document.getElementById('fillBtn').addEventListener('click', async () => {
    const rawText = document.getElementById('pasteArea').value;
    const statusDiv = document.getElementById('status');
    
    statusDiv.innerHTML = "Processing...";
  
    // 1. Parse the Copy-Pasted Data
    // Handles Tab (\t) from Excel/Sheets or Comma (,) from CSV
    const lines = rawText.split('\n');
    const studentData = {}; // Object for O(1) lookup: { "23201501": "25", ... }
  
    lines.forEach(line => {
      // Split by tab or comma, remove extra spaces
      let parts = line.split(/[\t,]+/);
      
      // Clean up parts (remove empty strings caused by trailing spaces)
      parts = parts.map(p => p.trim()).filter(p => p);
  
      if (parts.length >= 2) {
        // Assuming Column 1 is ID, Column 2 is Mark
        // Clean ID to remove any non-digit chars just in case
        let id = parts[0]; 
        let mark = parts[1];
        studentData[id] = mark;
      }
    });
  
    // 2. Send to Content Script
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    
    chrome.tabs.sendMessage(tab.id, {action: "fill", data: studentData}, (response) => {
      if (chrome.runtime.lastError) {
        statusDiv.innerHTML = `<div class="error-box">Error: Refresh the Connect page and try again.</div>`;
        return;
      }
  
      // 3. Render Report
      let html = "";
      
      // Success count
      if (response.updatedCount > 0) {
        html += `<div class="success-box">Successfully updated <b>${response.updatedCount}</b> students.</div>`;
      } else {
        html += `<div class="error-box">No matching students found on page.</div>`;
      }
  
      // Missing students warning
      if (response.missingIDs && response.missingIDs.length > 0) {
        html += `<div class="error-box">
                  <b>Missing in Connect:</b><br/>
                  The following IDs are in your Sheet but NOT on this page:<br/>
                  <div class="missing-list">${response.missingIDs.join('<br>')}</div>
                 </div>`;
      } else if (response.updatedCount > 0) {
          html += `<div style="color:#666; font-size:11px; margin-top:5px;">All students from sheet accounted for!</div>`;
      }
  
      statusDiv.innerHTML = html;
    });
  });