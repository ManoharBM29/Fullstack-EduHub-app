import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin key
  const adminKey = await prisma.adminKey.upsert({
    where: { key: process.env.ADMIN_API_KEY || 'eduhub_admin_key_2024' },
    update: {},
    create: {
      key: process.env.ADMIN_API_KEY || 'eduhub_admin_key_2024',
      name: 'EduHub Administrator'
    }
  });

  // Create sections
  const sections = await Promise.all([
    prisma.section.upsert({
      where: { slug: 'hero' },
      update: {},
      create: {
        slug: 'hero',
        title: 'Welcome to EduHub',
        content: `
          <div class="text-center">
            <h1 class="text-5xl font-bold text-gray-900 mb-6">Unlock Your Potential with EduHub</h1>
            <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover world-class courses taught by industry experts. Advance your career, learn new skills, 
              and join a community of lifelong learners.
            </p>
            <div class="space-x-4">
              <a href="/courses" class="btn-primary text-lg px-8 py-3">Explore Courses</a>
              <a href="/about" class="btn-secondary text-lg px-8 py-3">Learn More</a>
            </div>
          </div>
        `,
        order: 1,
        visible: true
      }
    }),

    prisma.section.upsert({
      where: { slug: 'features' },
      update: {},
      create: {
        slug: 'features',
        title: 'Why Choose EduHub?',
        content: `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">🎯</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Expert Instructors</h3>
              <p class="text-gray-600">Learn from industry professionals with real-world experience.</p>
            </div>
            <div class="text-center">
              <div class="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">⚡</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Flexible Learning</h3>
              <p class="text-gray-600">Study at your own pace with 24/7 access to course materials.</p>
            </div>
            <div class="text-center">
              <div class="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">🤝</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Community Support</h3>
              <p class="text-gray-600">Join a vibrant community of learners and mentors.</p>
            </div>
          </div>
        `,
        order: 2,
        visible: true
      }
    }),

    prisma.section.upsert({
      where: { slug: 'courses-overview' },
      update: {},
      create: {
        slug: 'courses-overview',
        title: 'Popular Course Categories',
        content: `
          <div class="text-center mb-8">
            <p class="text-lg text-gray-600">Explore our diverse range of courses across multiple disciplines</p>
          </div>
        `,
        order: 3,
        visible: true
      }
    })
  ]);

  // Create courses
  const courses = await Promise.all([
    prisma.course.upsert({
      where: { slug: 'artificial-intelligence' },
      update: {},
      create: {
        title: 'Artificial Intelligence Fundamentals',
        slug: 'artificial-intelligence',
        description: 'Master the core concepts of AI including machine learning, neural networks, and natural language processing.',
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
        category: 'Technology',
        instructorName: 'Dr. Sarah Chen',
        instructorImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        content: `
          <h2>Course Overview</h2>
          <p>This comprehensive course covers the fundamental concepts of Artificial Intelligence...</p>
          <h3>What You'll Learn</h3>
          <ul>
            <li>Machine Learning algorithms</li>
            <li>Neural Networks and Deep Learning</li>
            <li>Natural Language Processing</li>
            <li>Computer Vision</li>
            <li>AI Ethics and Responsible AI</li>
          </ul>
        `
      }
    }),

    prisma.course.upsert({
      where: { slug: 'web-development' },
      update: {},
      create: {
        title: 'Full Stack Web Development',
        slug: 'web-development',
        description: 'Learn to build modern web applications using React, Node.js, and databases.',
        imageUrl: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
        category: 'Development',
        instructorName: 'Mike Johnson',
        instructorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        content: `
          <h2>Course Overview</h2>
          <p>Become a full-stack developer with this hands-on course...</p>
        `
      }
    }),

    prisma.course.upsert({
      where: { slug: 'data-science' },
      update: {},
      create: {
        title: 'Data Science with Python',
        slug: 'data-science',
        description: 'Learn data analysis, visualization, and machine learning using Python and popular libraries.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
        category: 'Data Science',
        instructorName: 'Dr. Emily Rodriguez',
        instructorImage: 'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        content: `
          <h2>Course Overview</h2>
          <p>Master data science techniques and tools...</p>
        `
      }
    }),

    prisma.course.upsert({
      where: { slug: 'devops' },
      update: {},
      create: {
        title: 'DevOps and Cloud Infrastructure',
        slug: 'devops',
        description: 'Learn to automate deployments, manage cloud infrastructure, and implement CI/CD pipelines.',
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
        category: 'DevOps',
        instructorName: 'Alex Thompson',
        instructorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
        content: `
          <h2>Course Overview</h2>
          <p>Modern DevOps practices and tools...</p>
        `
      }
    })
  ]);

  // Create sample media
  const media = await Promise.all([
    prisma.media.create({
      data: {
        url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
        alt: 'Students learning together'
      }
    }),
    prisma.media.create({
      data: {
        url: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
        alt: 'Online education concept'
      }
    })
  ]);

  // Create sample contact messages
  const messages = await Promise.all([
    prisma.contactMessage.create({
      data: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        message: 'I would like to know more about your AI courses. Are there any prerequisites?'
      }
    }),
    prisma.contactMessage.create({
      data: {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        message: 'Do you offer corporate training programs for teams?'
      }
    })
  ]);

  console.log('✅ Database seeded successfully');
  console.log(`📊 Created: ${sections.length} sections, ${courses.length} courses, ${media.length} media items, ${messages.length} messages`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });