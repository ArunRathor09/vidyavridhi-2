import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import fs from 'fs'

const prisma = new PrismaClient()

async function main() {
  if (!fs.existsSync('backup')) {
    fs.mkdirSync('backup')
  }

  console.log('Starting export...')

  const country = await prisma.country.findMany()
  console.log(`Country: ${country.length}`)
  fs.writeFileSync('backup/country.json', JSON.stringify(country, null, 2))

  const category = await prisma.category.findMany()
  console.log(`Category: ${category.length}`)
  fs.writeFileSync('backup/category.json', JSON.stringify(category, null, 2))

  const course = await prisma.course.findMany()
  console.log(`Course: ${course.length}`)
  fs.writeFileSync('backup/course.json', JSON.stringify(course, null, 2))

  const news = await prisma.news.findMany()
  console.log(`News: ${news.length}`)
  fs.writeFileSync('backup/news.json', JSON.stringify(news, null, 2))

  const blog = await prisma.blog.findMany()
  console.log(`Blog: ${blog.length}`)
  fs.writeFileSync('backup/blog.json', JSON.stringify(blog, null, 2))

  const enquiry = await prisma.enquiry.findMany()
  console.log(`Enquiry: ${enquiry.length}`)
  fs.writeFileSync('backup/enquiry.json', JSON.stringify(enquiry, null, 2))

  const careerApplication = await prisma.careerApplication.findMany()
  console.log(`CareerApplication: ${careerApplication.length}`)
  fs.writeFileSync('backup/careerApplication.json', JSON.stringify(careerApplication, null, 2))

  const city = await prisma.city.findMany()
  console.log(`City: ${city.length}`)
  fs.writeFileSync('backup/city.json', JSON.stringify(city, null, 2))

  const exam = await prisma.exam.findMany()
  console.log(`Exam: ${exam.length}`)
  fs.writeFileSync('backup/exam.json', JSON.stringify(exam, null, 2))

  const college = await prisma.college.findMany({
    include: { categories: true, courses: true, exams: true },
  })
  console.log(`College: ${college.length}`)
  fs.writeFileSync('backup/college.json', JSON.stringify(college, null, 2))

  console.log('Backup done ✅')
}

main()
  .catch((e) => {
    console.error('❌ Error during export:')
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())