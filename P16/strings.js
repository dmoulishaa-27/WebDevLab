function formatName(name) {
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

function createSlug(text) {
  return text.toLowerCase().replaceAll(" ", "-");
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}...`;
}

function maskEmail(email) {
  const parts = email.split("@");
  return `${parts[0].charAt(0)}*****@${parts[1]}`;
}

console.log(formatName("mOULISHAA"));                                  
console.log(createSlug("Moulishaa Portfolio Project"));                
console.log(truncateText("Moulishaa is learning JavaScript", 14));    
console.log(maskEmail("moulishaa@gmail.com"));                        
