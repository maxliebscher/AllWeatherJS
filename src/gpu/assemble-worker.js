import { postBake } from '../clouds/preparation.js'
import { shaderRows } from './assemble.js'

self.onmessage = ({ data }) => postBake(shaderRows(data), () => [])
