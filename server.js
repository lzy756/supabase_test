require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 初始化 Supabase 客户端
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ==================== 认证接口 ====================

// 用户注册
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: '邮箱和密码不能为空' });
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ 
      message: '注册成功', 
      user: data.user,
      session: data.session 
    });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// 用户登录
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: '邮箱和密码不能为空' });
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ 
      message: '登录成功', 
      user: data.user,
      session: data.session,
      access_token: data.session.access_token
    });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// 用户登出
app.post('/api/auth/logout', async (req, res) => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: '登出成功' });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// ==================== 学生管理接口 ====================

// 获取认证的 Supabase 客户端
function getAuthenticatedClient(token) {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY,
    {
      global: {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    }
  );
}

// 验证 token 中间件
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: '未提供认证令牌' });
  }

  req.token = token;
  next();
};

// 获取所有学生
app.get('/api/students', authenticateToken, async (req, res) => {
  try {
    const client = getAuthenticatedClient(req.token);
    
    const { data, error } = await client
      .from('student')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ students: data });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// 获取单个学生
app.get('/api/students/:id', authenticateToken, async (req, res) => {
  try {
    const client = getAuthenticatedClient(req.token);
    const { id } = req.params;

    const { data, error } = await client
      .from('student')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ student: data });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// 添加学生
app.post('/api/students', authenticateToken, async (req, res) => {
  try {
    const client = getAuthenticatedClient(req.token);
    const { id, name, age } = req.body;

    if (!id || !name || !age) {
      return res.status(400).json({ error: 'ID、姓名和年龄不能为空' });
    }

    const { data, error } = await client
      .from('student')
      .insert([{ id, name, age }])
      .select();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json({ 
      message: '学生添加成功', 
      student: data[0] 
    });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// 删除学生
app.delete('/api/students/:id', authenticateToken, async (req, res) => {
  try {
    const client = getAuthenticatedClient(req.token);
    const { id } = req.params;

    const { error } = await client
      .from('student')
      .delete()
      .eq('id', id);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: '学生删除成功' });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// ==================== 服务器启动 ====================

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log(`请访问 http://localhost:${PORT} 查看管理界面`);
});
