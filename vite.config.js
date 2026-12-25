import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      neetoicons: "@bigbinary/neeto-icons",
      neetoui: "@bigbinary/neetoui",
    },
  },
});
