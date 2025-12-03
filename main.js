// common helpers
document.addEventListener('DOMContentLoaded', ()=> {
  // set year in footers
  for(let i=1;i<=6;i++){
    const el = document.getElementById('year'+(i===1? '': i));
    if(el) el.textContent = new Date().getFullYear();
  }

  // handle dashboard form submission
  const dashForm = document.getElementById('exchangeDashboardForm');
  if(dashForm){
    dashForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = {
        amount: document.getElementById('amountDashboard').value.trim(),
        fromCurrency: document.getElementById('fromCurrencyDashboard').value,
        toCurrency: document.getElementById('toCurrencyDashboard').value,
        bank: document.getElementById('bankDashboard').value,
        account: document.getElementById('accountDashboard').value.trim(),
        timestamp: new Date().toISOString()
      };
      // basic validation
      if(!data.amount || !data.account || data.account.length < 4){
        alert('تأكد من إدخال المبلغ ورقم الحساب (طول رقم كافٍ).'); return;
      }
      // save to localStorage
      localStorage.setItem('cashitalia_last', JSON.stringify(data));
      // redirect to confirm page
      window.location.href = 'confirm.html';
    });
  }

  // clear button
  const clearBtn = document.getElementById('clearBtn');
  if(clearBtn){
    clearBtn.addEventListener('click', ()=>{
      if(confirm('هل تريد مسح الحقول؟')){
        document.getElementById('amountDashboard').value = '';
        document.getElementById('accountDashboard').value = '';
      }
    });
  }

  // confirm page logic
  const confirmBox = document.getElementById('confirmationDetails');
  if(confirmBox){
    const raw = localStorage.getItem('cashitalia_last');
    if(!raw){
      confirmBox.innerHTML = '<p class="muted">لا توجد بيانات. الرجوع إلى الصفحة الرئيسية لإدخال طلب جديد.</p>';
    } else {
      const d = JSON.parse(raw);
      confirmBox.innerHTML = `
        <p><strong>المبلغ:</strong> ${d.amount} ${d.fromCurrency} → ${d.toCurrency || ''}</p>
        <p><strong>البنك:</strong> ${d.bank}</p>
        <p><strong>رقم الحساب:</strong> ${d.account}</p>
        <p class="muted">تاريخ الطلب: ${new Date(d.timestamp).toLocaleString()}</p>
      `;
      // edit & send
      const editBtn = document.getElementById('editBtn');
      const sendBtn = document.getElementById('sendBtn');
      if(editBtn) editBtn.addEventListener('click', ()=> window.location.href = 'index.html');
      if(sendBtn) sendBtn.addEventListener('click', ()=>{
        // build whatsapp message
        const msg = `طلب تحويل%0Aالمبلغ: ${d.amount} ${d.fromCurrency}%0Aإلى: ${d.toCurrency || ''}%0Aالبنك: ${d.bank}%0Aرقم الحساب: ${d.account}`;
        // replace phone with your number if you want real send
       const wa = `https://wa.me/01122933150/00393512636428?text=${msg}`;
        window.open(wa, '_blank');
      });
    }
  }
});
