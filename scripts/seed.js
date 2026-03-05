const { PrismaClient } = require('@prisma/client')
const password = require('bcryptjs')
const crypto = require('crypto')

const prisma = new PrismaClient()

function hashPassword(pwd) {
    return crypto.createHash('sha256').update(pwd).digest('hex')
}

async function main() {
    console.log('🌱 Seeding database...')

    // Create admin user
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Admin User',
            password: hashPassword('admin123'),
            role: 'ADMIN',
            active: true,
        },
    })
    console.log('✓ Created admin user:', admin.email)

    // Create staff user
    const staff = await prisma.user.upsert({
        where: { email: 'staff@example.com' },
        update: {},
        create: {
            email: 'staff@example.com',
            name: 'Staff Member',
            password: hashPassword('staff123'),
            role: 'STAFF',
            active: true,
        },
    })
    console.log('✓ Created staff user:', staff.email)

    // Create categories
    const categories = [
        { name: 'Fiction', slug: 'fiction' },
        { name: 'Literary', slug: 'literary' },
        { name: 'Contemporary', slug: 'contemporary' },
        { name: 'Philosophy', slug: 'philosophy' },
    ]

    for (const category of categories) {
        await prisma.category.upsert({
            where: { slug: category.slug },
            update: {},
            create: category,
        })
    }
    console.log('✓ Created categories')

    // Create demo books
    const books = [{
            title: 'The Echo of Eternity',
            slug: 'the-echo-of-eternity',
            subtitle: 'A story of time and memory',
            description: 'A profound exploration of how memory shapes our identity and connects us to the past. Through interwoven narratives, this novel examines the weight of choices and the beauty of second chances.',
            price: 24.99,
            salePrice: 19.99,
            stock: 45,
            featured: true,
            isbn: '978-0-123456-78-9',
            publishDate: new Date('2023-01-15'),
            formats: JSON.stringify(['Paperback', 'eBook', 'Hardcover']),
        },
        {
            title: 'Whispers in the Garden',
            slug: 'whispers-in-the-garden',
            subtitle: 'Letters never sent',
            description: 'A tender tale of love, loss, and the courage it takes to speak the truth. Set in a small coastal town, this novel follows a woman reconstructing the fragments of her past.',
            price: 22.99,
            salePrice: null,
            stock: 32,
            featured: false,
            isbn: '978-0-987654-32-1',
            publishDate: new Date('2023-03-22'),
            formats: JSON.stringify(['Paperback', 'eBook']),
        },
        {
            title: 'The Last Conversation',
            slug: 'the-last-conversation',
            subtitle: 'Perfect endings don\'t exist',
            description: 'A philosophical novel that challenges how we understand connection and mortality. Two strangers meet on a train and share stories that forever alter their perception of life.',
            price: 26.99,
            salePrice: 21.99,
            stock: 38,
            featured: false,
            isbn: '978-0-555666-77-8',
            publishDate: new Date('2023-06-10'),
            formats: JSON.stringify(['Paperback', 'eBook', 'Audiobook']),
        },
        {
            title: 'Beneath the Surface',
            slug: 'beneath-the-surface',
            subtitle: 'Where secrets lie dormant',
            description: 'A mystery woven through time. Discover the hidden truths that bind generations of one family together, and the secrets that could destroy them.',
            price: 23.99,
            salePrice: null,
            stock: 28,
            featured: false,
            isbn: '978-0-111222-33-4',
            publishDate: new Date('2023-09-05'),
            formats: JSON.stringify(['Paperback', 'eBook']),
        },
        {
            title: 'The Art of Becoming',
            slug: 'the-art-of-becoming',
            subtitle: 'A journey of transformation',
            description: 'An inspiring narrative about reinvention and the courage required to transform oneself. Perfect for readers seeking meaning and purpose.',
            price: 21.99,
            salePrice: null,
            stock: 52,
            featured: false,
            isbn: '978-0-444555-66-7',
            publishDate: new Date('2023-11-20'),
            formats: JSON.stringify(['Paperback', 'eBook']),
        },
        {
            title: 'City Lights, Silent Nights',
            slug: 'city-lights-silent-nights',
            subtitle: 'Urban solitude and connection',
            description: 'A collection of interconnected stories about isolation and unexpected friendships in the heart of a megacity. Each chapter is a new perspective on the same evening.',
            price: 25.99,
            salePrice: 20.99,
            stock: 41,
            featured: true,
            isbn: '978-0-777888-99-0',
            publishDate: new Date('2024-02-14'),
            formats: JSON.stringify(['Paperback', 'eBook', 'Hardcover']),
        },
    ]

    for (const book of books) {
        await prisma.book.upsert({
            where: { slug: book.slug },
            update: {},
            create: book,
        })
    }
    console.log('✓ Created 6 demo books')

    // Create demo leads
    const leads = [{
            firstName: 'Sarah',
            lastName: 'Mitchell',
            email: 'sarah.mitchell@example.com',
            phone: '+1-555-0101',
            country: 'United States',
            city: 'New York',
            location: 'New York, United States',
            source: 'CONTACT_FORM',
            stage: 'NEW',
            message: 'Interested in book club discussion about your latest work.',
        },
        {
            firstName: 'James',
            lastName: 'Chen',
            email: 'james.chen@example.com',
            phone: '+1-555-0102',
            country: 'Canada',
            city: 'Toronto',
            location: 'Toronto, Canada',
            source: 'NEWSLETTER',
            stage: 'QUALIFIED',
            message: null,
        },
        {
            firstName: 'Elena',
            lastName: 'Rodriguez',
            email: 'elena.rodriguez@example.com',
            phone: '+44-20-7946-0958',
            country: 'United Kingdom',
            city: 'London',
            location: 'London, United Kingdom',
            source: 'ORDER',
            stage: 'WON',
            message: null,
        },
        {
            firstName: 'Michael',
            lastName: 'Thompson',
            email: 'michael.thompson@example.com',
            phone: '+61-2-8962-8000',
            country: 'Australia',
            city: 'Sydney',
            location: 'Sydney, Australia',
            source: 'CONTACT_FORM',
            stage: 'CONTACTED',
            message: 'Would like to arrange a book signing event.',
        },
        {
            firstName: 'Lucia',
            lastName: 'Bergström',
            email: 'lucia.bergstrom@example.com',
            phone: '+46-8-5033-1000',
            country: 'Sweden',
            city: 'Stockholm',
            location: 'Stockholm, Sweden',
            source: 'NEWSLETTER',
            stage: 'QUALIFIED',
            message: null,
        },
        {
            firstName: 'David',
            lastName: 'Kumar',
            email: 'david.kumar@example.com',
            phone: '+91-11-4056-8000',
            country: 'India',
            city: 'New Delhi',
            location: 'New Delhi, India',
            source: 'CONTACT_FORM',
            stage: 'NEW',
            message: 'Translation inquiry for Hindi market.',
        },
        {
            firstName: 'Marie',
            lastName: 'Martin',
            email: 'marie.martin@example.com',
            phone: '+33-1-4006-1000',
            country: 'France',
            city: 'Paris',
            location: 'Paris, France',
            source: 'CONTACT_FORM',
            stage: 'WON',
            message: 'Purchased full book series.',
        },
        {
            firstName: 'Sophie',
            lastName: 'Anderson',
            email: 'sophie.anderson@example.com',
            phone: '+1-555-0108',
            country: 'United States',
            city: 'Los Angeles',
            location: 'Los Angeles, United States',
            source: 'NEWSLETTER',
            stage: 'NEW',
            message: null,
        },
        {
            firstName: 'Carlos',
            lastName: 'Gonzalez',
            email: 'carlos.gonzalez@example.com',
            phone: '+34-91-7890-000',
            country: 'Spain',
            city: 'Madrid',
            location: 'Madrid, Spain',
            source: 'ORDER',
            stage: 'WON',
            message: null,
        },
        {
            firstName: 'Yuki',
            lastName: 'Tanaka',
            email: 'yuki.tanaka@example.com',
            phone: '+81-3-6826-4000',
            country: 'Japan',
            city: 'Tokyo',
            location: 'Tokyo, Japan',
            source: 'CONTACT_FORM',
            stage: 'QUALIFIED',
            message: 'Publisher interest for Japanese edition.',
        },
    ]

    for (const lead of leads) {
        await prisma.lead.create({
            data: lead,
        })
    }
    console.log('✓ Created 10 demo leads')

    // Create sample settings
    await prisma.settings.upsert({
        where: { id: 'main' },
        update: {},
        create: {
            id: 'main',
            siteTitle: 'The Author',
            siteTagline: 'Stories that resonate',
            accentColor: '#c9a961',
            accentColorAlt: '#b8999a',
            socialLinks: JSON.stringify({
                twitter: 'https://twitter.com',
                instagram: 'https://instagram.com',
                goodreads: 'https://goodreads.com',
            }),
        },
    })
    console.log('✓ Created site settings')

    console.log('\n✅ Database seeded successfully!')
    console.log('\n📝 Demo Credentials:')
    console.log('   Admin: admin@example.com / admin123')
    console.log('   Staff: staff@example.com / staff123')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async() => {
        await prisma.$disconnect()
    })