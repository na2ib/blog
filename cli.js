require('dotenv').config()
const { Sequelize, QueryTypes } = require('sequelize')

const dbUrl = new URL(process.env.DATABASE_URL)
dbUrl.searchParams.delete('sslmode')

const sequelize = new Sequelize(dbUrl.toString(), {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
})

const main = async () => {
  try {
    await sequelize.authenticate()
    const blogs = await sequelize.query('SELECT * FROM blogs', {
      type: QueryTypes.SELECT
    })
    blogs.forEach((blog) => {
      console.log(`${blog.author}: '${blog.title}', ${blog.likes} likes`)
    })
    await sequelize.close()
  } catch (error) {
    console.error('Failed to query blogs:', error)
    process.exitCode = 1
  }
}

main()
