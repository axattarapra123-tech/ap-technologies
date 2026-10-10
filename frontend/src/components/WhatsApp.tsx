'use client';

import { useState, useEffect } from 'react';

export default function WhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="https://wa.me/919723690712?text=Hello%20AP%20Technologies,%20I%20would%20like%20to%20discuss%20a%20project!"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[99] bg-[#25D366] text-white p-3.5 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 active:scale-95 flex items-center justify-center cursor-pointer"
      aria-label="Contact AP Technologies on WhatsApp"
    >
      <svg
        className="w-6 h-6 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.967C16.63 2.022 14.162.999 11.533 1c-5.445 0-9.87 4.372-9.874 9.802-.001 1.73.473 3.41 1.37 4.908l-.92 3.36 3.454-.906zM17.5 14.38c-.326-.163-1.925-.95-2.221-1.058-.297-.11-.513-.163-.73.163-.216.325-.838 1.058-1.027 1.275-.19.217-.378.244-.704.082-.326-.163-1.379-.508-2.628-1.622-.972-.867-1.627-1.938-1.817-2.264-.19-.325-.02-.501.143-.663.146-.146.326-.38.489-.57.163-.19.217-.325.326-.543.109-.217.054-.407-.027-.57-.081-.162-.73-1.76-1.002-2.413-.265-.636-.534-.55-.73-.56-.19-.01-.407-.012-.624-.012-.217 0-.57.081-.868.407-.298.326-1.138 1.112-1.138 2.71 0 1.597 1.167 3.142 1.329 3.359.163.217 2.298 3.51 5.566 4.923.778.337 1.384.537 1.858.687.781.248 1.492.213 2.054.129.627-.094 1.925-.786 2.197-1.507.271-.72.271-1.339.19-1.472-.08-.133-.298-.217-.624-.38z" />
      </svg>
    </a>
  );
}
