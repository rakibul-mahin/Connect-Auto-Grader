chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "fill") {
      const sheetData = request.data;
      
      const studentInputs = document.querySelectorAll('input[placeholder="Student"]');
      const markInputs = document.querySelectorAll('input[placeholder="Marks"]');
      
      let updatedCount = 0;
      const foundIDs = new Set(); 
  
      for (let i = 0; i < studentInputs.length; i++) {
        const rawValue = studentInputs[i].value || "";
        
        let pageID = "";
        if (rawValue.includes("-")) {
            pageID = rawValue.split('-')[0].trim();
        } else {
            pageID = rawValue.trim();
        }
  

        if (sheetData.hasOwnProperty(pageID)) {
          const markToEnter = sheetData[pageID];
          
          if (markInputs[i]) {
              markInputs[i].value = markToEnter;
              

              markInputs[i].dispatchEvent(new Event('input', {bubbles: true}));
              markInputs[i].dispatchEvent(new Event('change', {bubbles: true}));
              markInputs[i].dispatchEvent(new Event('blur', {bubbles: true}));
              
              markInputs[i].style.border = "2px solid #4CAF50";
              
              updatedCount++;
              foundIDs.add(pageID);
          }
        }
      }
  
      const missingIDs = Object.keys(sheetData).filter(id => !foundIDs.has(id));
  
      sendResponse({
        updatedCount: updatedCount,
        missingIDs: missingIDs
      });
    }
  });