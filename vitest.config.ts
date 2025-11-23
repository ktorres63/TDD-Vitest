import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,      // permite usar describe/it sin importar
    environment: 'node' // no usamos navegador
  }
})
