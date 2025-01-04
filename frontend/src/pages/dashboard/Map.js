import React, { useEffect, useState } from 'react';

const Map = () => {
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  useEffect(() => {
    
    const loadMapScript = () => {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = "https://apis.mappls.com/advancedmaps/api/0ec8a551bb6c52185d80282e718eb7df/map_sdk?layer=vector&v=3.0&callback=initMap1";
        script.defer = true;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    
    window.initMap1 = () => {
      const map = new window.mappls.Map('map', {
        center: [17.659920, 75.906387],
        zoomControl: true,
        location: true,
        zoom: 10  
      });

      
      const marker = new window.mappls.Marker({
        map: map,
        position: {
          lat: 17.659920,
          lng: 75.906387
        },
        icon_url: 'https://apis.mapmyindia.com/map_v3/1.png'
      });

      
      const circle = new window.mappls.Circle({
        map: map,
        center: {
          lat: 17.659920,
          lng: 75.906387
        },
        radius: 7777,  // 1 km radius in meters
        fillColor: "transparent",
        strokeColor: "blue",
        strokeWeight: 2  
      });

      
      marker.setMap(map);
      circle.setMap(map);

      
      setIsMapLoaded(true);
    };

   
    loadMapScript().catch((error) => {
      console.error("Error loading Mappls script:", error);
    });

    
    return () => {
      if (window.map) {
        window.map.remove();
      }
    };
  }, []);

  return (
    <div id="map" style={{ width: '100%', height: '100vh', backgroundColor: isMapLoaded ? 'transparent' : 'gray' }}></div>
  );
};

export default Map;
