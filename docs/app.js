const projects=[
  [
    "pixcrawler",
    "PixCrawler",
    "Plan an image dataset by category, resolution and download limit.",
    "Dataset planner",
    "https://github.com/alaamer12/PixCrawler",
    "Project"
  ],
  [
    "fer2013",
    "Facial expression recognition",
    "Compare eight models on seven expression classes. ImprovedCNN reached 64.26% test accuracy.",
    "Model comparison",
    "",
    ""
  ],
  [
    "movies",
    "Movie revenue prediction",
    "Compare XGBoost results on 3,679 films using post-release data.",
    "Experiment results",
    "https://github.com/joe101-cmyk/Regression/blob/add-xgboost-notebook/notebooks/Movie_Revenue_Preprocessing_and_XGBoost.ipynb",
    "Notebook"
  ],
  [
    "city",
    "City Pulse",
    "Explore weekday and weekend demand across 2.79 million NYC taxi trips.",
    "Taxi dashboard",
    "",
    ""
  ],
  [
    "learning",
    "University Performance",
    "Compare assessment scores with student activity across courses.",
    "Learning dashboard",
    "",
    ""
  ],
  [
    "records",
    "Student Records",
    "See how permissions change across five roles.",
    "Access preview",
    "",
    ""
  ],
  [
    "library",
    "Library Management",
    "Track loans and calculate late fees.",
    "Loan calculator",
    "",
    ""
  ],
  [
    "smartcart",
    "SmartCart",
    "Manage stock and sales in a Java Swing application.",
    "Checkout demo",
    "https://github.com/MohamedHAbdelmonem/Smart-Cart",
    "Repository"
  ],
  [
    "autoelite",
    "AutoElite",
    "Compare cars and estimate monthly payments.",
    "Payment calculator",
    "https://github.com/MohamedHAbdelmonem/AUTO-BL3A2L",
    "Repository"
  ]
]
const el=id=>document.getElementById(id)
const nav=el('nav'), panel=el('controls'), out=el('output')
const project=projects.find(p=>p[0]===new URLSearchParams(location.search).get('project'))||projects[0]
const [id,title,description,tool,url,link]=project
projects.forEach(p=>nav.add(new Option(p[1],p[0])))
nav.value=id
nav.onchange=()=>location.search='?project='+nav.value
document.title=title+' · Moneam'
document.querySelector('h1').textContent=title
el('kind').textContent=tool
el('description').textContent=description
if(url){el('repo').href=url; el('repo').textContent=link+' ↗'}
const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const cards=rows=>'<div class="grid">'+rows.map(([k,v])=>'<div class="muted">'+esc(k)+'<strong>'+esc(v)+'</strong></div>').join('')+'</div>'
const bar=(label,value,max,display,active=false)=>'<div class="row"><span>'+esc(label)+'</span><b>'+esc(display)+'</b></div><div class="meter"><i style="width:'+Math.min(100,100*value/max)+'%;'+(active?'background:var(--mint)':'')+'"></i></div>'
const sample='Interactive preview with fictional data. Changes stay in this tab.'
let update
function setup(fields,render,note=sample){
 el('note').textContent=note
 const controls=fields.map(([name,values,initial,min=0,max=10000])=>{
 const label=document.createElement('label')
 label.textContent=name
 const select=Array.isArray(values)
 const field=document.createElement(select?'select':'input')
 if(select)values.forEach((v,i)=>field.add(new Option(v,i)))
 else{
 field.type=values
 if(values==='number'){field.min=min;field.max=max;field.step='any';field.required=true}
 else field.maxLength=160
 }
 field.value=initial
 label.append(field);panel.append(label)
 return field
 })
 update=()=>{
 if(controls.some(f=>!f.validity.valid)){out.textContent='Choose a value within the allowed range.';return}
 render(...controls.map(f=>f.type==='text'?f.value:Number(f.value)))
 }
 panel.oninput=update
 update()
}
if(id==='pixcrawler'){
 setup([['Categories, separated by commas','text','Cats, Dogs, Birds'],['Images per category','number',500,1,10000],['Minimum size',['224 × 224','512 × 512','1024 × 1024'],0]],(text,n,i)=>{
 const labels=[...new Set(text.split(',').map(s=>s.trim()).filter(Boolean))]
 if(!labels.length||!Number.isInteger(n)){out.textContent='Add a category and enter a whole number.';return}
 const size=[224,512,1024][i]
 out.innerHTML=cards([['Categories',labels.length],['Image limit',fmt(n*labels.length)],['Minimum width',size+' px']])+labels.map((l,j)=>bar(l,n,Math.max(n,1000),fmt(n)+' images',j%2===0)).join('')+'<button>Download JSON plan ↓</button>'
 out.querySelector('button').onclick=()=>{
 const config={name:'image_dataset',categories:labels,max_images_per_category:n,engines:['primary','secondary','tertiary'],quality_filters:{min_resolution:[size,size],formats:['jpg','png','webp']}}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(config,null,2)],{type:'application/json'}));a.download='dataset.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 },'Build a configuration using the public PixCrawler example. The planner does not crawl websites.')
}
if(id==='fer2013'){
 const models=['ImprovedCNN','VGG16','ResNet50','EfficientNetB0','MobileNetV2','DenseNet121','CNN','MLP']
 const scores=[64.26,60.10,59.54,58.14,56.49,55.11,53.98,32.20]
 setup([['Model A',models,0],['Model B',models,1]],(a,b)=>{
 out.innerHTML=cards([['Accuracy gap',Math.abs(scores[a]-scores[b]).toFixed(2)+' pp'],['Expression classes',7]])+
 [...new Set([a,b])].map(i=>bar(models[i],scores[i],100,scores[i].toFixed(2)+'%',i===a)).join('')
 },'FER2013 test results. The gap is in percentage points. This view compares measured scores and does not process photos.')
}
if(id==='movies'){
 const runs=['Default','Tuned','Selected features','With release weekday']
 const error=[26.95,26.51,26.12,25.95],r2=[.8582,.8636,.8633,.8632]
 setup([['Experiment',runs,3]],i=>{
 out.innerHTML=cards([['Test R² on log revenue',r2[i].toFixed(4)],['Mean absolute error','$'+error[i].toFixed(2)+'M']])+runs.map((l,j)=>bar(l,error[j],30,'$'+error[j].toFixed(2)+'M',i===j)).join('')
 },'Mean absolute error in USD millions, rounded to two decimals. Lower values indicate smaller errors.')
}
if(id==='learning'){
 setup([['Course',['Statistics','Programming','Databases'],0],['Activity',['All students','Less than 20 visits','20 visits or more'],0]],(i,j)=>{
 const rows=[[10,61],[24,85],[30,79],[14,62],[46,92],[17,66]].map(([n,s],k)=>[n+i*2,s-(k%3)*i*3,k+1]).filter(([n])=>!j||(j===1?n<20:n>=20))
 out.innerHTML=cards([['Students',rows.length],['Mean score',fmt(rows.reduce((s,r)=>s+r[1],0)/rows.length)+'%']])+rows.map(([n,s,k])=>bar('Student '+k+' · '+n+' visits',s,100,s+'%',n>=20)).join('')
 },'Fictional course data for this preview. The original warehouse combines seven Open University datasets.')
}
if(id==='records'){
 setup([['Preview role',['Student','Teaching assistant','Instructor','Registrar','Administrator'],0]],i=>{
 const perms=['Own grades','Course roster','Edit grades','Manage enrollment','Manage accounts']
 out.innerHTML=perms.map((p,j)=>'<div class="row"><span>'+p+'</span><b>'+([[0],[1],[1,2],[1,3],[1,3,4]][i].includes(j)?'✓ Allowed':'Restricted')+'</b></div><hr style="border:0;border-top:1px solid var(--line)">').join('')
 },'Illustrative roles and permissions only. No connection to student records.')
}
if(id==='library'){
 setup([['Days borrowed','number',18],['Loan period (days)','number',14,1],['Fee per late day (EGP)','number',3]],(days,period,fee)=>{
 if(!Number.isInteger(days)||!Number.isInteger(period)){out.textContent='Enter whole days.';return}
 const late=Math.max(days-period,0)
 out.innerHTML=cards([['Loan status',late?'Overdue':'On time'],['Late days',late],['Fee','EGP '+fmt(late*fee)]])+bar('Days used',days,period,days+' / '+period,!late)
 },'Example fee policy. Change the period or daily rate to test another loan.')
}
if(id==='smartcart'){
 const stock=[24,18,12],prices=[25,10,60]
 let total=0
 setup([['Product',['Notebook','Pen','Sketchbook'],0],['Quantity','number',2,1,100]],(i,q)=>{
 const valid=Number.isInteger(q)&&q<=stock[i]
 out.innerHTML=cards([['Unit price','EGP '+prices[i]],['In stock',stock[i]],['Sales','EGP '+fmt(total)]])+bar('Remaining inventory',stock[i],[24,18,12][i],stock[i]+' units',true)+(valid?'<button>Record sale · EGP '+fmt(q*prices[i])+'</button>':'Choose a whole quantity within available stock.')
 if(valid)out.querySelector('button').onclick=()=>{stock[i]-=q;total+=q*prices[i];update()}
 })
}
if(id==='autoelite'){
 setup([['Price (EGP)','number',950000,1,100000000],['Down payment (%)','number',25,0,100],['Annual rate (%)','number',12,0,100],['Term',['24 months','36 months','48 months','60 months'],2]],(p,d,r,i)=>{
 const n=24+i*12,m=r/1200,loan=p*(1-d/100),pay=m?loan*m/(-Math.expm1(-n*Math.log1p(m))):loan/n
 out.innerHTML=cards([['Monthly payment','EGP '+fmt(pay)],['Total interest','EGP '+fmt(Math.max(0,pay*n-loan))]])+bar('Down payment',d,100,'EGP '+fmt(p*d/100),true)+bar('Financed',100-d,100,'EGP '+fmt(loan))
 },'Illustrative fixed-rate estimate with monthly installments. Fees and insurance excluded.')
}
if(id==='city'){
 const week=[36315,19826,13280,9150,7218,13379,31729,67790,93724,100247,102984,107999,114659,119330,130930,135636,135003,149335,154811,134108,117912,116206,98988,69416]
 const end=[34598,26611,19523,11995,6050,2803,4763,8189,13850,21849,30036,36440,42641,43674,44362,45415,47387,46156,45521,40174,34499,35375,34329,30148]
 setup([['Pickup hour · New York time',week.map((_,h)=>String(h).padStart(2,'0')+':00'),18]],h=>{
 const a=week[h]/23,b=end[h]/8
 out.innerHTML=cards([['Total trips at this hour',fmt(week[h]+end[h])],['Busier on average',a>b?'Weekdays':'Weekends']])+bar('Weekday average',a,7000,fmt(a),true)+bar('Weekend average',b,7000,fmt(b))+'<img src="city.svg" alt="Weekday demand peaks at 6 pm and weekend demand peaks at 4 pm." style="width:100%;display:block;margin-top:22px">'
 },'January 2024 · Average pickups per day at the selected hour, across 23 weekdays and 8 weekend days.')
}
