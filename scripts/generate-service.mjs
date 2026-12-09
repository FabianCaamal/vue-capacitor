import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const name = process.argv[2]

if (!name || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
  throw new Error('Indica un nombre en kebab-case, por ejemplo: payments o account-statement')
}

const pascalName = name
  .split('-')
  .map((part) => part[0].toUpperCase() + part.slice(1))
  .join('')
const camelName = pascalName[0].toLowerCase() + pascalName.slice(1)

const filePath = join(process.cwd(), 'src', 'services', `${camelName}Service.ts`)

if (existsSync(filePath)) {
  throw new Error(`El servicio ya existe: ${filePath}`)
}

const content = `import { BaseService } from './baseService'

class ${pascalName}Service extends BaseService<unknown> {
  protected module = '${pascalName}'
}

export const ${camelName}Service = new ${pascalName}Service()
`

writeFileSync(filePath, content, { flag: 'wx' })
console.log(`Service created: ${filePath}`)
