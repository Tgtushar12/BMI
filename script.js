 // Utility conversions
    function lbToKg(lb){return lb * 0.45359237}
    function inToM(i){return i * 0.0254}

    const form = document.getElementById('bmiForm')
    const weightEl = document.getElementById('weight')
    const heightEl = document.getElementById('height')
    const weightUnitEl = document.getElementById('weightUnit')
    const heightUnitEl = document.getElementById('heightUnit')
    const bmiValueEl = document.getElementById('bmiValue')
    const bmiCategoryEl = document.getElementById('bmiCategory')
    const bmiAdviceEl = document.getElementById('bmiAdvice')
    const outputEl = document.getElementById('output')
    const historyList = document.getElementById('historyList')
    const resetBtn = document.getElementById('resetBtn')

    // Load history from localStorage
    function loadHistory(){
      const raw = localStorage.getItem('bmi_history')
      if(!raw) return []
      try{return JSON.parse(raw)}catch(e){return []}
    }
    function saveHistory(arr){localStorage.setItem('bmi_history', JSON.stringify(arr))}

    function renderHistory(){
      const list = loadHistory()
      historyList.innerHTML = ''
      if(list.length===0){
        historyList.innerHTML = '<li style="justify-content:center;color:var(--muted)">No recent calculations</li>'
        return
      }
      list.slice().reverse().forEach(item=>{
        const li = document.createElement('li')
        li.innerHTML = `<div>${item.date} — ${item.bmi} BMI</div><div class="muted">${item.cat}</div>`
        historyList.appendChild(li)
      })
    }

    function getCategory(bmi){
      if(bmi < 18.5) return {name:'Underweight', className:'underweight', advice:'Consider gaining weight gradually.'}
      if(bmi < 25) return {name:'Normal', className:'normal', advice:'Great — keep a balanced diet and activity.'}
      if(bmi < 30) return {name:'Overweight', className:'overweight', advice:'Try increasing activity and reviewing diet.'}
      return {name:'Obese', className:'obese', advice:'Consult a healthcare professional for guidance.'}
    }

    function formatDate(d){
      return d.toLocaleString()
    }

    form.addEventListener('submit', function(e){
      e.preventDefault()
      const wRaw = parseFloat(weightEl.value)
      const hRaw = parseFloat(heightEl.value)
      if(!wRaw || !hRaw){
        alert('Please enter valid weight and height values.')
        return
      }

      // convert to kg and meters
      let weightKg = wRaw
      if(weightUnitEl.value === 'lb') weightKg = lbToKg(wRaw)

      let heightM
      if(heightUnitEl.value === 'cm') heightM = hRaw / 100
      else if(heightUnitEl.value === 'm') heightM = hRaw
      else if(heightUnitEl.value === 'in') heightM = inToM(hRaw)

      if(heightM <= 0){ alert('Please enter a valid height.'); return }

      const bmi = weightKg / (heightM * heightM)
      const bmiRounded = Math.round(bmi * 10) / 10

      const cat = getCategory(bmiRounded)

      bmiValueEl.textContent = bmiRounded.toFixed(1)
      bmiCategoryEl.textContent = cat.name
      bmiCategoryEl.className = 'category ' + cat.className
      bmiAdviceEl.textContent = cat.advice
      outputEl.style.display = 'flex'

      // push to history (keep last 10)
      const history = loadHistory()
      history.push({date: formatDate(new Date()), bmi: bmiRounded.toFixed(1), cat: cat.name})
      if(history.length > 10) history.shift()
      saveHistory(history)
      renderHistory()
    })

    resetBtn.addEventListener('click', ()=>{
      weightEl.value = ''
      heightEl.value = ''
      document.getElementById('age').value = ''
      outputEl.style.display = 'none'
    })

    // initialize
    renderHistory()