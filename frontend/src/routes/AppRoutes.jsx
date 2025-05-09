// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import HomePage from "../pages/HomePage";
// import LoginPage from "../pages/LoginPage";

// // Pages Devises
// import ListeDevises from "../pages/devises/ListeDevises";
// // import AjouterDevise from "../pages/devises/AjouterDevise";
// // import ModifierDevise from "../pages/devises/ModifierDevise";
// // import RechercherDevise from "../pages/devises/RechercherDevise";
// // import DetailsDevise from "../pages/devises/DetailsDevise";
// // import DeviseParPays from "../pages/devises/DeviseParPays";

// // // Pages Taux
// // import ListeTaux from "../pages/taux/ListeTaux";
// // import AjouterTaux from "../pages/taux/AjouterTaux";
// // import ModifierTaux from "../pages/taux/ModifierTaux";
// // import RechercherTauxParDate from "../pages/taux/RechercherTauxParDate";
// // import TauxParId from "../pages/taux/TauxParId";
// // import TauxParDevise from "../pages/taux/TauxParDevise";

// // // Pages Transactions
// // import ListeTransactions from "../pages/transactions/ListeTransactions";
// // import AjouterTransaction from "../pages/transactions/AjouterTransaction";
// // import ModifierTransaction from "../pages/transactions/ModifierTransaction";
// // import TransactionParId from "../pages/transactions/TransactionParId";
// // import RechercherTransactionParDate from "../pages/transactions/RechercherTransactionParDate";
// // import RechercherTransactionParUtilisateur from "../pages/transactions/RechercherTransactionParUtilisateur";
// // import RechercherTransactionParDevise from "../pages/transactions/RechercherTransactionParDevise";
// // import RechercherTransactionParPeriode from "../pages/transactions/RechercherTransactionParPeriode";
// // import TransactionsParUtilisateur from "../pages/transactions/TransactionsParUtilisateur";
// // import MontantParPeriode from "../pages/transactions/MontantParPeriode";
// // import MontantParUtilisateur from "../pages/transactions/MontantParUtilisateur";
// // import NombreTransactionParDevise from "../pages/transactions/NombreTransactionParDevise";
// // import BeneficeParPeriode from "../pages/transactions/BeneficeParPeriode";
// // import PerteParPeriode from "../pages/transactions/PerteParPeriode";
// // import ExporterTransactionsExcel from "../pages/transactions/ExporterTransactionsExcel";
// // import ExporterTransactionsPDF from "../pages/transactions/ExporterTransactionsPDF";

// // // Pages Utilisateurs
// // import ListeUtilisateurs from "../pages/utilisateurs/ListeUtilisateurs";
// // import AjouterUtilisateur from "../pages/utilisateurs/AjouterUtilisateur";
// // import ModifierUtilisateur from "../pages/utilisateurs/ModifierUtilisateur";
// // import UtilisateurParId from "../pages/utilisateurs/UtilisateurParId";
// // import RechercherUtilisateur from "../pages/utilisateurs/RechercherUtilisateur";

// export default function AppRoutes() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/login" element={<LoginPage />} />

//         {/* Routes Devises */}
//         <Route path="/devises" element={<ListeDevises />} />
//         {/* <Route path="/devises/ajouter" element={<AjouterDevise />} />
//         <Route path="/devises/modifier/:id" element={<ModifierDevise />} />
//         <Route path="/devises/rechercher" element={<RechercherDevise />} />
//         <Route path="/devises/details/:id" element={<DetailsDevise />} />
//         <Route path="/devises/pays/:pays" element={<DeviseParPays />} /> */}

//         {/* Routes Taux */}
//         {/* <Route path="/taux" element={<ListeTaux />} />
//         <Route path="/taux/ajouter" element={<AjouterTaux />} />
//         <Route path="/taux/modifier/:id" element={<ModifierTaux />} />
//         <Route path="/taux/rechercher" element={<RechercherTauxParDate />} />
//         <Route path="/taux/id/:id" element={<TauxParId />} />
//         <Route path="/taux/devise/:deviseId" element={<TauxParDevise />} /> */}

//         {/* Routes Transactions
//         <Route path="/transactions" element={<ListeTransactions />} />
//         <Route path="/transactions/ajouter" element={<AjouterTransaction />} />
//         <Route
//           path="/transactions/modifier/:id"
//           element={<ModifierTransaction />}
//         />
//         <Route path="/transactions/id/:id" element={<TransactionParId />} />
//         <Route
//           path="/transactions/recherche/date"
//           element={<RechercherTransactionParDate />}
//         />
//         <Route
//           path="/transactions/recherche/utilisateur/:utilisateurId"
//           element={<RechercherTransactionParUtilisateur />}
//         />
//         <Route
//           path="/transactions/recherche/devise"
//           element={<RechercherTransactionParDevise />}
//         />
//         <Route
//           path="/transactions/recherche/periode"
//           element={<RechercherTransactionParPeriode />}
//         />
//         <Route
//           path="/transactions/utilisateur/:utilisateurId"
//           element={<TransactionsParUtilisateur />}
//         />
//         <Route
//           path="/transactions/montant/periode"
//           element={<MontantParPeriode />}
//         />
//         <Route
//           path="/transactions/montant/utilisateur/:utilisateurId"
//           element={<MontantParUtilisateur />}
//         />
//         <Route
//           path="/transactions/nombre/devise"
//           element={<NombreTransactionParDevise />}
//         />
//         <Route
//           path="/transactions/benefices/periode"
//           element={<BeneficeParPeriode />}
//         />
//         <Route
//           path="/transactions/pertes/periode"
//           element={<PerteParPeriode />}
//         />
//         <Route
//           path="/transactions/export/excel"
//           element={<ExporterTransactionsExcel />}
//         />
//         <Route
//           path="/transactions/export/pdf"
//           element={<ExporterTransactionsPDF />}
//         /> */}

//         {/* Routes Utilisateurs */}
//         {/* <Route path="/utilisateurs" element={<ListeUtilisateurs />} />
//         <Route path="/utilisateurs/ajouter" element={<AjouterUtilisateur />} />
//         <Route
//           path="/utilisateurs/modifier/:id"
//           element={<ModifierUtilisateur />}
//         />
//         <Route path="/utilisateurs/id/:id" element={<UtilisateurParId />} />
//         <Route
//           path="/utilisateurs/rechercher"
//           element={<RechercherUtilisateur />}
//         /> */}
//       </Routes>
//     </Router>
//   );
// }

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import HomePage from "../pages/HomePage";
// import LoginPage from "../pages/LoginPage";
// import MainLayout from "../layouts/MainLayout";
// import ListeDevises from "../pages/devises/ListeDevises";

// export default function AppRoutes() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={<LoginPage />} />

//         <Route element={<MainLayout />}>
//           {/* <Route index element={<HomePage />} /> */}
//           <Route path="/" element={<HomePage />} />
//           <Route path="/devises" element={<ListeDevises />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import ListeDevises from "../pages/devises/ListeDevises";
import AjouterDevise from "../pages/devises/AjouterDevise";


// Import vérifié avec console.log
import MainLayout from "../layouts/MainLayout/index";
// import MainLayout from "../layouts/MainLayout";
console.log("MainLayout importé:", MainLayout);

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* Structure de route corrigée */}
        <Route path="/" element={<MainLayout />}>
          {/*<Route path="/" element={<HomePage />} />*/}
          <Route index element={<HomePage />} />
          <Route path="/devises" element={<ListeDevises />} />
          <Route path="devises/ajouter" element={<AjouterDevise />} />
        </Route>
      </Routes>
    </Router>
  );
}