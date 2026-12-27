fetch('http://localhost:3000/health').then(async r=>{if(!r.ok)throw Error(String(r.status));console.log(await r.json());}).catch(e=>{console.error(e);process.exitCode=1;});
