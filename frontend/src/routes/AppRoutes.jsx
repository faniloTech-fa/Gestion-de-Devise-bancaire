// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import HomePage from "../pages/HomePage";
// import LoginPage from "../pages/LoginPage";
// import ListeDevises from "../pages/devises/ListeDevises";
// import AjouterDevise from "../pages/devises/AjouterDevise";
// import ModifierDevise from "../pages/devises/ModifierDevise";
// import ListeUtilisateurs from "../pages/utilisateurs/ListeUtilisateurs";
// import AjouterUtilisateur from "../pages/utilisateurs/AjouterUtilisateur";
// import ModifierUtilisateur from "../pages/utilisateurs/ModifierUtilisateur";
// import ListeTaux from "../pages/taux/ListeTaux";
// import AjouterTaux from "../pages/taux/AjouterTaux";
// import ModifierTaux from "../pages/taux/ModifierTaux";
// import ListeTransactions from "../pages/transactions/ListeTransactions";
// import AjouterTransaction from "../pages/transactions/AjouterTransaction";
// import ModifierTransaction from "../pages/transactions/ModifierTransaction";
// import MainLayout from "../layouts/MainLayout";
// import { isAuthenticated } from "../routes/authUtils"; 
// const ProtectedRoute = ({ children }) => {
//   return isAuthenticated() ? children : <Navigate to="/login" replace />;
// };

// const PublicRoute = ({ children }) => {
//   return !isAuthenticated() ? children : <Navigate to="/" replace />;
// };

// export default function AppRoutes() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={
//           <PublicRoute>
//             <LoginPage />
//           </PublicRoute>
//         } />

//         {/* Routes protégées */}
//         <Route path="/" element={
//           <ProtectedRoute>
//             <MainLayout />
//           </ProtectedRoute>
//         }>
//           <Route index element={<HomePage />} />
//           <Route path="/devises" element={<ListeDevises />} />
//           <Route path="devises/ajouter" element={<AjouterDevise />} />
//           <Route path="devises/modifier/:id" element={<ModifierDevise />} />
//           <Route path="/utilisateurs" element={<ListeUtilisateurs />} />
//           <Route path="/utilisateurs/ajouter" element={<AjouterUtilisateur />} />
//           <Route path="/utilisateurs/modifier/:id" element={<ModifierUtilisateur />} />
//           <Route path="/taux" element={<ListeTaux />} />
//           <Route path="/taux/ajouter" element={<AjouterTaux />} />
//           <Route path="/transactions/ajouter" element={<AjouterTransaction />} />
//           <Route path="/taux/modifier/:id" element={<ModifierTaux />} />
//           <Route path="/transactions/modifier/:id" element={<ModifierTransaction />} />
//           <Route path="/transactions" element={<ListeTransactions />} />
//         </Route>

//         {/* Redirection pour les routes inconnues */}
//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </Router>
//   );
// }

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import ListeDevises from "../pages/devises/ListeDevises";
import AjouterDevise from "../pages/devises/AjouterDevise";
import ModifierDevise from "../pages/devises/ModifierDevise";
import ListeUtilisateurs from "../pages/utilisateurs/ListeUtilisateurs";
import AjouterUtilisateur from "../pages/utilisateurs/AjouterUtilisateur";
import ModifierUtilisateur from "../pages/utilisateurs/ModifierUtilisateur";
import ListeTaux from "../pages/taux/ListeTaux";
import AjouterTaux from "../pages/taux/AjouterTaux";
import ModifierTaux from "../pages/taux/ModifierTaux";
import ListeTransactions from "../pages/transactions/ListeTransactions";
import AjouterTransaction from "../pages/transactions/AjouterTransaction";
import ModifierTransaction from "../pages/transactions/ModifierTransaction";
import Confidentialite from "../pages/foot/Confidentialite";
import Utilisation from "../pages/foot/Utilisation";
import Contact from "../pages/foot/Contact";
import MainLayout from "../layouts/MainLayout";
import { isAuthenticated } from "../routes/authUtils";

const isFirstLaunch = () => {
  const firstVisit = localStorage.getItem("isFirstVisit");
  if (firstVisit === null) {
    localStorage.setItem("isFirstVisit", "false");
    return true;
  }
  return false;
};

const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  return !isAuthenticated() ? children : <Navigate to="/" replace />;
};

export default function AppRoutes() {
  const firstLaunch = isFirstLaunch();

  return (
    <Router>
      <Routes>
        {/* Redirection automatique vers /login au premier démarrage */}
        {firstLaunch && <Route path="*" element={<Navigate to="/login" replace />} />}

        <Route path="/login" element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } />

        {/* Routes protégées */}
        <Route path="/" element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }>
          <Route index element={<HomePage />} />
          <Route path="/devises" element={<ListeDevises />} />
          <Route path="devises/ajouter" element={<AjouterDevise />} />
          <Route path="devises/modifier/:id" element={<ModifierDevise />} />
          <Route path="/utilisateurs" element={<ListeUtilisateurs />} />
          <Route path="/utilisateurs/ajouter" element={<AjouterUtilisateur />} />
          <Route path="/utilisateurs/modifier/:id" element={<ModifierUtilisateur />} />
          <Route path="/taux" element={<ListeTaux />} />
          <Route path="/taux/ajouter" element={<AjouterTaux />} />
          <Route path="/transactions/ajouter" element={<AjouterTransaction />} />
          <Route path="/taux/modifier/:id" element={<ModifierTaux />} />
          <Route path="/transactions/modifier/:id" element={<ModifierTransaction />} />
          <Route path="/transactions" element={<ListeTransactions />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="/utilisation" element={<Utilisation />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Redirection pour les routes inconnues */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
