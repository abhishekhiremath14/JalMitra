import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
plugins: [react(), tailwindcss()],
server: {
host: '0.0.0.0',
allowedHosts: ['5173-kode-ws-565232ea9.hebbale.academy'],
},
})