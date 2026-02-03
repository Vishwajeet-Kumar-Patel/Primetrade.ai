const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User.model');
const Task = require('../models/Task.model');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create demo users
    const demoUsers = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'Password123',
        bio: 'Full-stack developer and tech enthusiast',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'Password123',
        bio: 'Product manager with a passion for innovation',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane'
      },
      {
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'Demo123',
        bio: 'Demo account for testing',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo'
      }
    ];

    const users = await User.create(demoUsers);
    console.log(`✅ Created ${users.length} demo users`);

    // Create demo tasks for first user
    const demoTasks = [
      {
        title: 'Complete project documentation',
        description: 'Write comprehensive README and API documentation',
        status: 'in-progress',
        priority: 'high',
        tags: ['documentation', 'work'],
        userId: users[0]._id,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
      },
      {
        title: 'Review pull requests',
        description: 'Review and merge pending PRs from the team',
        status: 'todo',
        priority: 'medium',
        tags: ['code-review', 'team'],
        userId: users[0]._id,
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Fix authentication bug',
        description: 'Users are experiencing logout issues on mobile devices',
        status: 'todo',
        priority: 'urgent',
        tags: ['bug', 'authentication'],
        userId: users[0]._id,
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Implement dark mode',
        description: 'Add dark mode toggle to the application',
        status: 'todo',
        priority: 'low',
        tags: ['feature', 'ui'],
        userId: users[0]._id
      },
      {
        title: 'Database optimization',
        description: 'Optimize slow queries and add proper indexes',
        status: 'completed',
        priority: 'high',
        tags: ['performance', 'database'],
        userId: users[0]._id,
        isCompleted: true,
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Weekly team meeting',
        description: 'Discuss project progress and upcoming tasks',
        status: 'completed',
        priority: 'medium',
        tags: ['meeting', 'team'],
        userId: users[0]._id,
        isCompleted: true,
        completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      }
    ];

    const tasks = await Task.create(demoTasks);
    console.log(`✅ Created ${tasks.length} demo tasks`);

    console.log('\n📝 Demo Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('1. Email: john@example.com');
    console.log('   Password: Password123');
    console.log('   (Account with sample tasks)');
    console.log('\n2. Email: jane@example.com');
    console.log('   Password: Password123');
    console.log('\n3. Email: demo@example.com');
    console.log('   Password: Demo123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedData();
