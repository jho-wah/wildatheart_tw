cd "${1:-.}"
{ echo "/* 由 projects/data-*.js 合併產生，請勿直接編輯 */"; echo "const PJ=[];"
  for f in projects/data-*.js; do sed -e 's/^window\.P={/PJ.push({/' -e 's/^};$/});/' "$f"; done
  echo 'const THM={dolphin:"ocean",reef:"ocean",wetland:"ocean","taichung-power":"energy",nuclear:"energy",kehe:"energy","onshore-wind":"energy","tcc-hoping":"indig",mining:"indig",shalun:"land",erlin:"land",qiaotou:"land",wildlife:"wild",degrowth:"degrowth"};'
  echo 'PJ.forEach(p=>p._th=THM[p.id]);'
} > assets/all-projects.js
