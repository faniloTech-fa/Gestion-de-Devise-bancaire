import React from "react";
import PropTypes from "prop-types";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";


function MainLayout({ children }) {
  console.log("MainLayout children:", children);

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      <div className="fixed inset-y-0 left-0 z-50 w-64">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col ml-64 h-screen overflow-hidden">
        <Navbar />
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6 px-4 sm:px-6 lg:px-8 h-full">
            <div className="max-w-7xl mx-auto h-full">

              <Outlet />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

// Export default explicite et vérifiable
export default MainLayout;

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
};
// import React from "react";
// import PropTypes from "prop-types";
// import Sidebar from "./Sidebar";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// export default function MainLayout({ children }) {
//   return (
//     <div className="h-screen flex overflow-hidden bg-gray-50">
//       {/* Sidebar */}
//       <div className="fixed inset-y-0 left-0 z-50 w-64">
//         <Sidebar />
//       </div>

//       {/* Contenu principal */}
//       <div className="flex-1 flex flex-col ml-64 h-screen overflow-hidden">
//         {/* Navbar */}
//         <Navbar />

//         {/* Zone de contenu */}
//         <main className="flex-1 relative overflow-y-auto focus:outline-none">
//           <div className="py-6 px-4 sm:px-6 lg:px-8">
//             <div className="max-w-7xl mx-auto">{children}</div>
//           </div>
//         </main>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </div>
//   );
// }

// MainLayout.propTypes = {
//   children: PropTypes.node.isRequired,
// };
// import React from "react";
// import PropTypes from "prop-types";
// import Sidebar from "./Sidebar";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// export default function MainLayout({ children }) {
//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Sidebar fixe */}
//       <Sidebar />

//       {/* Contenu principal */}
//       <div className="flex-1 flex flex-col ml-64">
//         {" "}
//         {/* ml-64 doit correspondre à la largeur de votre sidebar */}
//         {/* Navbar */}
//         <Navbar />
//         {/* Contenu dynamique */}
//         <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-gray-50">
//           <div className="max-w-7xl mx-auto h-full">{children}</div>
//         </main>
//         {/* Footer */}
//         <Footer />
//       </div>
//     </div>
//   );
// }

// MainLayout.propTypes = {
//   children: PropTypes.node.isRequired,
// };
// // MainLayout.jsx
// import React from "react";
// import PropTypes from "prop-types";
// import Sidebar from "./Sidebar";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

// export default function MainLayout({ children }) {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Sidebar />
//       <div className="ml-64 flex flex-col min-h-screen">
//         <Navbar />
//         <main className="flex-1 overflow-y-auto p-4 md:p-8">
//           <div className="max-w-7xl mx-auto">{children}</div>
//         </main>
//         <Footer />
//       </div>
//     </div>
//   );
// }

// MainLayout.propTypes = {
//   children: PropTypes.node.isRequired,
// };
