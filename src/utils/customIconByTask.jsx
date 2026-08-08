// customIconByTask.js
const getIconName = (taskName) => {
    switch (taskName) {
      case 'Hardware': return 'Monitor';
      case 'Jaringan': return 'Wifi';
      case 'Software': return 'Database';
      case 'Zoom': return 'Video';
      default: return 'Database'; // Default icon
    }
  };
  
  export default getIconName;
  