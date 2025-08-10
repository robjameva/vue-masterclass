/* eslint-env node */

import { fakerEN_US as faker } from '@faker-js/faker'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
)

const testingUserEmail = process.env.TESTING_USER_EMAIL
if (!testingUserEmail) {
  console.error('Have you forgot to add TESTING_USER_EMAIL to your .env file?')
  process.exit()
}

const logErrorAndExit = (tableName, error) => {
  console.error(
    `An error occurred in table '${tableName}' with code ${error.code}: ${error.message}`
  )
  process.exit(1)
}

const logStep = (stepMessage) => {
  console.log(stepMessage)
}

const TestUserExists = async (username) => {
  logStep('Checking if primary test user exists...')
  const { data, error } = await supabase
    .from('profiles')
    .select('id, username')
    .eq('username', username)
    .single()

  if (error) {
    console.log('Primary test user not found. Will create one.')
    return false
  }

  logStep('Primary test user is found.')
  return data?.id
}

const createTestUser = async (testUserNum = 0) => {
  logStep(`Creating test user ${testUserNum}...`)
  const isTestUser = testUserNum > 0
  const firstName = !isTestUser ? 'Robert' : 'Test'
  const lastName = !isTestUser ? 'Evanik' : 'Account'
  const userName = !isTestUser ? 'robjameva' : `testaccount${testUserNum}`
  const email = !isTestUser ? testingUserEmail : `testuser${testUserNum}@example.com`
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: 'password',
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
        full_name: firstName + ' ' + lastName,
        username: userName
      }
    }
  })

  if (error) {
    logErrorAndExit('Users', error)
  }

  if (data) {
    const userId = data.user.id
    await supabase.from('profiles').insert({
      id: userId,
      full_name: firstName + ' ' + lastName,
      username: userName,
      bio: 'The testing account',
      avatar_url: `https://i.pravatar.cc/150?u=${data.user.id}`
    })

    logStep('Test user created successfully.')
    return userId
  }
}

const seedProjects = async (numEntries, userIds) => {
  logStep('Seeding projects...')
  const projects = []

  for (let i = 0; i < numEntries; i++) {
    const name = faker.lorem.words(3)

    projects.push({
      name: name,
      slug: name.toLocaleLowerCase().replace(/ /g, '-'),
      description: faker.lorem.paragraphs(2),
      status: faker.helpers.arrayElement(['in-progress', 'completed']),
      collaborators: faker.helpers.arrayElements(userIds, { min: 2, max: 5 }),
    })
  }

  const { data, error } = await supabase
    .from('projects')
    .insert(projects)
    .select('id')

  if (error) return logErrorAndExit('Projects', error)

  logStep('Projects seeded successfully.')

  return data
}

const seedTasks = async (numEntries, projectsIds, userIds) => {
  logStep('Seeding tasks...')
  const tasks = []

  for (let i = 0; i < numEntries; i++) {
    tasks.push({
      name: faker.lorem.words(3),
      status: faker.helpers.arrayElement(['in-progress', 'completed']),
      description: faker.lorem.paragraph(),
      due_date: faker.date.future(),
      profile_id: faker.helpers.arrayElement(userIds),
      project_id: faker.helpers.arrayElement(projectsIds),
      collaborators: faker.helpers.arrayElements([userIds])
    })
  }

  const { data, error } = await supabase
    .from('tasks')
    .insert(tasks)
    .select('id')

  if (error) return logErrorAndExit('Tasks', error)

  logStep('Tasks seeded successfully.')

  return data
}

const seedDatabase = async (numEntriesPerTable) => {
  let userIds = []
  const testUsersNumArray = Array.from({ length: 5 }, (_, i) => i + 1)

  const myUserId = await TestUserExists('robjameva')

  if (!myUserId) {
    const primaryTestUserId = await createTestUser(0)
    userIds.push(primaryTestUserId)
  } else {
    userIds.push(myUserId)
  }

  for (let i = 0; i < testUsersNumArray.length; i++) {
    const testUserNum = testUsersNumArray[i]
    const testUserId = await createTestUser(testUserNum)
    if (testUserId) {
      logStep(`Test user ${testUserNum} created with ID: ${testUserId}`)
      userIds.push(testUserId)
    } else {
      logStep(`Test user ${testUserNum} already exists or failed to create.`)
    }
  }

  const projectsIds = (await seedProjects(numEntriesPerTable, userIds)).map(
    (project) => project.id
  )
  await seedTasks(numEntriesPerTable, projectsIds, userIds)
}

const numEntriesPerTable = 10

seedDatabase(numEntriesPerTable)
