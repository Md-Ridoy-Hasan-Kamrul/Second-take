import { getPayload } from 'payload'

import config from '../payload.config'
import { seed } from './index'

// Top-level await: `payload run` exits as soon as the module finishes loading.
try {
  await seed(await getPayload({ config }))
  process.exit(0)
} catch (err) {
  console.error(err)
  process.exit(1)
}
