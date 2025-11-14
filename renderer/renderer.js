const enrollBtn = document.getElementById('enrollBtn');
const verifyBtn = document.getElementById('verifyBtn');
const result = document.getElementById('result');

enrollBtn.addEventListener('click', async () => {
  const empId = document.getElementById('empId').value;
  const res = await window.electronAPI.enroll(empId);
  result.textContent = res;
});

verifyBtn.addEventListener('click', async () => {
  const empId = document.getElementById('empId').value;
  const res = await window.electronAPI.verify(empId);
  result.textContent = res;
});

// Optional: automatic verification every 30 minutes
setInterval(async () => {
  const empId = document.getElementById('empId').value;
  if(empId) {
    const res = await window.electronAPI.verify(empId);
    console.log(`Auto-check for ${empId}: ${res}`);
  }
}, 30 * 60 * 1000);
