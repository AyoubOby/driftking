// Puts the version number into each build and copies the one game file where it is needed
const fs=require('fs');
const n=+process.env.GITHUB_RUN_NUMBER,repo=process.env.GITHUB_REPOSITORY,[owner,name]=repo.split('/');
const edit=(f,from,to)=>{const s=fs.readFileSync(f,'utf8');if(!(from instanceof RegExp?from.test(s):s.includes(from)))throw new Error(from+' not found in '+f);fs.writeFileSync(f,s.replace(from,()=>to))};
edit('game/index.html',"const BUILD=0,REPO='';",`const BUILD=${n},REPO='${repo}';`);
fs.copyFileSync('game/index.html','pc/index.html');
fs.mkdirSync('android/app/src/main/assets',{recursive:true});
fs.copyFileSync('game/index.html','android/app/src/main/assets/index.html');
const p=JSON.parse(fs.readFileSync('pc/package.json'));
p.version='1.2.'+n;
p.build.publish={provider:'github',owner,repo:name};
fs.writeFileSync('pc/package.json',JSON.stringify(p,null,2));
edit('android/app/build.gradle',/versionCode \d+/,'versionCode '+(100+n));
edit('android/app/build.gradle',/versionName '[^']*'/,`versionName '1.2.${n}'`);
