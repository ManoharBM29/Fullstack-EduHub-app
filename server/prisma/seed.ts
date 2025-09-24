import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.contactMessage.deleteMany();
  await prisma.media.deleteMany();
  await prisma.course.deleteMany();
  await prisma.section.deleteMany();
  await prisma.adminKey.deleteMany();

  // Create admin key
  const adminKey = await prisma.adminKey.create({
    data: {
      key: process.env.ADMIN_API_KEY || 'eduhub_admin_key_2024',
      name: 'EduHub Administrator'
    }
  });

  // Create sections
  const sections = await Promise.all([
    prisma.section.create({
      data: {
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
              <a href="/courses" class="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">Explore Courses</a>
              <a href="/about" class="inline-block bg-gray-200 text-gray-800 px-8 py-3 rounded-lg hover:bg-gray-300">Learn More</a>
            </div>
          </div>
        `,
        order: 1,
        visible: true
      }
    }),

    prisma.section.create({
      data: {
        slug: 'features',
        title: 'Why Choose EduHub?',
        content: `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">🎯</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Expert Instructors</h3>
              <p class="text-gray-600">Learn from industry professionals with real-world experience.</p>
            </div>
            <div class="text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span class="text-2xl">⚡</span>
              </div>
              <h3 class="text-xl font-semibold mb-2">Flexible Learning</h3>
              <p class="text-gray-600">Study at your own pace with 24/7 access to course materials.</p>
            </div>
            <div class="text-center">
              <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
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

    prisma.section.create({
      data: {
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

  // Create courses with reliable image URLs
  // Create courses with technology-related images
const courses = await Promise.all([
  prisma.course.create({
    data: {
      title: 'Artificial Intelligence Fundamentals',
      slug: 'artificial-intelligence',
      description: 'Master the core concepts of AI including machine learning, neural networks, and natural language processing.',
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'AI & Machine Learning',
      instructorName: 'Dr. Sarah Chen',
      instructorImage: 'https://i.pravatar.cc/150?img=1',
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

  prisma.course.create({
    data: {
      title: 'Full Stack Web Development',
      slug: 'web-development',
      description: 'Learn to build modern web applications using React, Node.js, and databases.',
      imageUrl: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'Web Development',
      instructorName: 'Mike Johnson',
      instructorImage: 'https://i.pravatar.cc/150?img=2',
      content: `
        <h2>Course Overview</h2>
        <p>Become a full-stack developer with this hands-on course covering frontend and backend technologies.</p>
      `
    }
  }),

  prisma.course.create({
    data: {
      title: 'Data Science with Python',
      slug: 'data-science',
      description: 'Learn data analysis, visualization, and machine learning using Python and popular libraries.',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'Data Science',
      instructorName: 'Dr. Emily Rodriguez',
      instructorImage: 'https://i.pravatar.cc/150?img=3',
      content: `
        <h2>Course Overview</h2>
        <p>Master data science techniques and tools for real-world applications.</p>
      `
    }
  }),

  prisma.course.create({
    data: {
      title: 'DevOps and Cloud Infrastructure',
      slug: 'devops',
      description: 'Learn to automate deployments, manage cloud infrastructure, and implement CI/CD pipelines.',
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'DevOps',
      instructorName: 'Alex Thompson',
      instructorImage: 'https://i.pravatar.cc/150?img=4',
      content: `
        <h2>Course Overview</h2>
        <p>Modern DevOps practices and tools for efficient software delivery.</p>
      `
    }
  }),

  prisma.course.create({
    data: {
      title: 'Mobile App Development',
      slug: 'mobile-development',
      description: 'Build cross-platform mobile applications using React Native and Flutter.',
      imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'Mobile Development',
      instructorName: 'Jessica Wang',
      instructorImage: 'https://i.pravatar.cc/150?img=5',
      content: `
        <h2>Course Overview</h2>
        <p>Create powerful mobile applications for iOS and Android platforms.</p>
      `
    }
  }),

  prisma.course.create({
    data: {
      title: 'Cyber Security Essentials',
      slug: 'cyber-security',
      description: 'Learn essential security practices, threat detection, and protection strategies.',
      imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'Cyber Security',
      instructorName: 'David Kim',
      instructorImage: 'https://i.pravatar.cc/150?img=6',
      content: `
        <h2>Course Overview</h2>
        <p>Protect systems and networks from cyber threats with proven security practices.</p>
      `
    }
  }),

  prisma.course.create({
    data: {
      title: 'Cloud Computing with AWS',
      slug: 'cloud-computing',
      description: 'Master Amazon Web Services and deploy scalable cloud applications.',
      imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'Cloud Computing',
      instructorName: 'Maria Garcia',
      instructorImage: 'https://i.pravatar.cc/150?img=7',
      content: `
        <h2>Course Overview</h2>
        <p>Learn to build and deploy applications on AWS cloud infrastructure.</p>
      `
    }
  }),

  prisma.course.create({
    data: {
      title: 'Blockchain Development',
      slug: 'blockchain',
      description: 'Build decentralized applications and smart contracts on blockchain platforms.',
      imageUrl: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80',
      category: 'Blockchain',
      instructorName: 'James Wilson',
      instructorImage: 'https://i.pravatar.cc/150?img=8',
      content: `
        <h2>Course Overview</h2>
        <p>Explore blockchain technology and develop decentralized applications.</p>
      `
    }
  })
]);

  // Create sample media
  // Create technology-related media
const media = await Promise.all([
  prisma.media.create({
    data: {
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      alt: 'Programming on laptop'
    }
  }),
  prisma.media.create({
    data: {
      url: 'https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      alt: 'Data visualization dashboard'
    }
  }),
  prisma.media.create({
    data: {
      url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      alt: 'Cloud computing infrastructure'
    }
  }),
  prisma.media.create({
    data: {
      url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      alt: 'Mobile app development'
    }
  }),
  prisma.media.create({
    data: {
      url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80',
      alt: 'Cyber security concepts'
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
        message: 'Do you offer corporate training programs for teams? I need training for 10 employees.'
      }
    }),
    prisma.contactMessage.create({
      data: {
        name: 'Robert Johnson',
        email: 'robert.j@example.com',
        message: 'Are the courses self-paced or do they have specific schedules?'
      }
    })
  ]);

  console.log('✅ Database seeded successfully!');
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