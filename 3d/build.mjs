import {build} from 'esbuild'
import fs from 'node:fs'
const result=await build({entryPoints:['src/main.js'],bundle:true,minify:true,write:false,legalComments:'inline',target:'es2020'})
const licenses=['three','lucide'].map(lib=>fs.readFileSync('node_modules/'+lib+'/LICENSE','utf8')).join('\n')
const html=fs.readFileSync('src/index.html','utf8')
 .replace('</body>',()=>'<script type="text/plain" id="licenses">'+licenses+'</script></body>')
 .replace('/*CSS*/',()=>fs.readFileSync('src/style.css','utf8'))
 .replace('/*SCRIPT*/',()=>result.outputFiles[0].text.replaceAll('</script>','<\\/script>'))
fs.writeFileSync('index.html',html)
