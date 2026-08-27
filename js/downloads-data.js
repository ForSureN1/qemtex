/* ============================================================
   Qemtex — downloads catalogue
   Used by downloads.html. Sample document list — replace with
   the live document library (and real file links) before launch.
   ============================================================ */
(function (global) {
  'use strict';

  var CATEGORIES = [
    { key: 'product-data', label: 'Product Data' },
    { key: 'safety-data', label: 'Safety Data Sheets' },
    { key: 'certificates', label: 'Certificates' },
    { key: 'application', label: 'Application Guides' },
    { key: 'sustainability', label: 'Sustainability' },
    { key: 'brochures', label: 'Brochures' },
    { key: 'company', label: 'Company Profile' }
  ];

  var DOCUMENTS = [
    { name: 'Technical Data Sheet — Polyester Powder Coatings', category: 'product-data' },
    { name: 'Technical Data Sheet — Epoxy Powder Coatings', category: 'product-data' },
    { name: 'Technical Data Sheet — Epoxy-Polyester Hybrid', category: 'product-data' },
    { name: 'Technical Data Sheet — Polyurethane Powder Coatings', category: 'product-data' },
    { name: 'Technical Data Sheet — Acryl Powder Coatings', category: 'product-data' },
    { name: 'Technical Data Sheet — Super Durable Polyester', category: 'product-data' },
    { name: 'Technical Data Sheet — FBE (Fusion-Bonded Epoxy)', category: 'product-data' },

    { name: 'Safety Data Sheet — Polyester Powder Coatings', category: 'safety-data' },
    { name: 'Safety Data Sheet — Epoxy Powder Coatings', category: 'safety-data' },
    { name: 'Safety Data Sheet — Epoxy-Polyester Hybrid', category: 'safety-data' },
    { name: 'Safety Data Sheet — Polyurethane Powder Coatings', category: 'safety-data' },
    { name: 'Safety Data Sheet — Acryl Powder Coatings', category: 'safety-data' },

    { name: 'ISO 9001:2015 Certificate', category: 'certificates' },
    { name: 'ISO 14001:2015 Certificate', category: 'certificates' },
    { name: 'Qualicoat Class 2 Certificate — Super Durable', category: 'certificates' },
    { name: 'REACH Compliance Statement', category: 'certificates' },
    { name: 'RoHS Compliance Statement', category: 'certificates' },

    { name: 'Application Guide — Pretreatment & Substrate Preparation', category: 'application' },
    { name: 'Application Guide — Electrostatic Application', category: 'application' },
    { name: 'Application Guide — Cure Schedule Reference', category: 'application' },
    { name: 'Application Guide — FBE Pipeline Coating Procedure', category: 'application' },

    { name: 'Sustainability Report 2025', category: 'sustainability' },
    { name: 'Environmental Policy Statement', category: 'sustainability' },

    { name: 'Qemtex Product Range Brochure', category: 'brochures' },
    { name: 'Colour Range Catalogue — RAL Classic', category: 'brochures' },
    { name: 'Specialty Coatings Brochure', category: 'brochures' },

    { name: 'Qemtex Company Profile', category: 'company' },
    { name: 'Facility Overview & Capabilities', category: 'company' }
  ];

  global.QEMTEX_DOC_CATEGORIES = CATEGORIES;
  global.QEMTEX_DOCUMENTS = DOCUMENTS;
})(window);
