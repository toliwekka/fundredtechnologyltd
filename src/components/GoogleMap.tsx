import React, { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

const GoogleMap: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    const initMap = async () => {
      const loader = new Loader({
        apiKey: 'AIzaSyD2oN6yflb1IQnk5xshbMt7J1b9ZIaZ_uU',
        version: 'weekly',
        libraries: ['places']
      });

      try {
        await loader.load();
        
        if (mapRef.current) {
          // FundRed Technology location in Ntinda, Kampala
          const fundredLocation = { lat: 0.3476, lng: 32.6052 };
          
          const map = new google.maps.Map(mapRef.current, {
            center: fundredLocation,
            zoom: 15,
            styles: [
              {
                featureType: 'all',
                elementType: 'geometry.fill',
                stylers: [{ color: '#f5f5f5' }]
              },
              {
                featureType: 'water',
                elementType: 'geometry',
                stylers: [{ color: '#e9e9e9' }, { lightness: 17 }]
              },
              {
                featureType: 'road',
                elementType: 'geometry',
                stylers: [{ color: '#ffffff' }, { lightness: 17 }]
              },
              {
                featureType: 'poi',
                elementType: 'geometry',
                stylers: [{ color: '#f5f5f5' }, { lightness: 21 }]
              },
              {
                featureType: 'poi.park',
                elementType: 'geometry',
                stylers: [{ color: '#dedede' }, { lightness: 21 }]
              }
            ],
            disableDefaultUI: false,
            zoomControl: true,
            mapTypeControl: false,
            scaleControl: true,
            streetViewControl: false,
            rotateControl: false,
            fullscreenControl: true
          });

          // Custom marker for FundRed Technology
          const marker = new google.maps.Marker({
            position: fundredLocation,
            map: map,
            title: 'FundRed Technology Ltd',
            icon: {
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" fill="#F97316" stroke="white" stroke-width="4"/>
                  <circle cx="20" cy="20" r="8" fill="white"/>
                  <text x="20" y="25" text-anchor="middle" fill="#F97316" font-family="Arial" font-size="10" font-weight="bold">FR</text>
                </svg>
              `),
              scaledSize: new google.maps.Size(40, 40),
              anchor: new google.maps.Point(20, 20)
            }
          });

          // Info window
          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div style="padding: 10px; font-family: Inter, sans-serif;">
                <h3 style="margin: 0 0 8px 0; color: #F97316; font-weight: 600;">FundRed Technology Ltd</h3>
                <p style="margin: 0 0 4px 0; color: #374151; font-size: 14px;">Smart Tech. Smarter Growth.</p>
                <p style="margin: 0; color: #6B7280; font-size: 12px;">Ntinda, Kampala, Uganda</p>
                <div style="margin-top: 8px;">
                  <a href="tel:+256787312701" style="color: #F97316; text-decoration: none; font-size: 12px;">+256 700 123 456</a>
                </div>
              </div>
            `
          });

          marker.addListener('click', () => {
            infoWindow.open(map, marker);
          });

          mapInstanceRef.current = map;
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error);
        // Fallback content
        if (mapRef.current) {
          mapRef.current.innerHTML = `
            <div class="flex items-center justify-center h-full bg-gray-100 rounded-lg">
              <div class="text-center">
                <div class="text-gray-500 mb-2">
                  <svg width="48" height="48" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <p class="text-gray-600 font-medium">FundRed Technology</p>
                <p class="text-gray-500 text-sm">Ntinda, Kampala, Uganda</p>
              </div>
            </div>
          `;
        }
      }
    };

    initMap();
  }, []);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-64 rounded-lg border border-gray-200 bg-gray-100"
      style={{ minHeight: '256px' }}
    />
  );
};

export default GoogleMap;