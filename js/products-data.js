/* ============================================================
   Qemtex — shared product catalogue
   Used by find-products.html (grid + filters) and
   product-detail.html (single product view).
   Sample data — replace with the live SKU list before launch.
   ============================================================ */
(function (global) {
  'use strict';

  var GLOSS_RANGE = {
    'flat': '5–15 GU',
    'matte': '15–30 GU',
    'satin': '30–50 GU',
    'semi-gloss': '50–70 GU',
    'gloss': '70–85 GU',
    'high-gloss': '85–95 GU'
  };

  var PRODUCTS = [
    {
      code: 'QX-PE-9005', name: 'Jet Black', chem: 'PE', chemName: 'Polyester',
      color: 'black', colorLabel: 'Black', swatch: '#0A0A0A',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A deep, true black in Qemtex’s standard polyester system — the workhorse choice for exterior architectural and industrial work where colour retention matters.',
      features: ['Strong UV and weather resistance for long-term outdoor use', 'Reliable colour and gloss retention over the service life of the coating', 'TGIC-free formulation for reduced sensitisation risk']
    },
    {
      code: 'QX-PE-9010', name: 'Pure White', chem: 'PE', chemName: 'Polyester',
      color: 'white', colorLabel: 'White', swatch: '#F1ECE1',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic', tgicLabel: 'TGIC',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A bright, clean white polyester finish suited to exterior cladding, railings and general industrial parts exposed to weathering.',
      features: ['Excellent exterior durability and chalk resistance', 'Consistent shade batch to batch', 'Smooth, defect-free flow-out']
    },
    {
      code: 'QX-PE-7016', name: 'Anthracite Grey', chem: 'PE', chemName: 'Polyester',
      color: 'grey', colorLabel: 'Grey', swatch: '#293133',
      gloss: 'matte', glossLabel: 'Matte', finish: 'fine-texture', finishLabel: 'Fine Texture',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A popular architectural anthracite in a fine matte texture, widely specified for facades, fencing and aluminium joinery.',
      features: ['Fine texture helps conceal minor substrate and handling marks', 'Matte finish reduces glare on large architectural surfaces', 'Good exterior weathering performance']
    },
    {
      code: 'QX-PE-5015', name: 'Sky Blue', chem: 'PE', chemName: 'Polyester',
      color: 'blue', colorLabel: 'Blue', swatch: '#2271B3',
      gloss: 'semi-gloss', glossLabel: 'Semi-Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic', tgicLabel: 'TGIC',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A bright, saturated sky blue with a semi-gloss finish, well suited to equipment, signage and general industrial components.',
      features: ['Balanced semi-gloss sheen for functional parts', 'Good colour stability under indoor and covered outdoor use', 'Smooth flow for a clean finished appearance']
    },
    {
      code: 'QX-PE-3020', name: 'Traffic Red', chem: 'PE', chemName: 'Polyester',
      color: 'red', colorLabel: 'Red', swatch: '#CC0605',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A high-visibility traffic red in a durable outdoor polyester, commonly used for safety equipment, barriers and signage.',
      features: ['High colour saturation for signage and safety applications', 'Reliable exterior gloss retention', 'TGIC-free formulation']
    },
    {
      code: 'QX-PE-6018', name: 'Yellow Green', chem: 'PE', chemName: 'Polyester',
      color: 'green', colorLabel: 'Green', swatch: '#57A639',
      gloss: 'satin', glossLabel: 'Satin', finish: 'sand-texture', finishLabel: 'Sand Texture',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic', tgicLabel: 'TGIC',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A fresh yellow-green in a sand texture satin finish, giving a tactile, low-glare surface for outdoor equipment and furniture.',
      features: ['Sand texture adds grip and hides fingerprints', 'Satin sheen suited to furniture and equipment housings', 'Good exterior durability']
    },
    {
      code: 'QX-PE-4008', name: 'Signal Violet', chem: 'PE', chemName: 'Polyester',
      color: 'purple', colorLabel: 'Purple', swatch: '#6C4675',
      gloss: 'satin', glossLabel: 'Satin', finish: 'antique-texture', finishLabel: 'Antique Texture',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic', tgicLabel: 'TGIC',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A rich signal violet finished with an antique texture for a distinctive, hand-finished appearance on decorative hardware and furniture.',
      features: ['Antique texture gives a distinctive, non-uniform surface character', 'Satin sheen suited to decorative applications', 'Consistent shade across production runs']
    },
    {
      code: 'QX-PE-2004', name: 'Pure Orange', chem: 'PE', chemName: 'Polyester',
      color: 'orange', colorLabel: 'Orange', swatch: '#E75B12',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'wrinkle', finishLabel: 'Wrinkle',
      type: 'polyester', typeLabel: 'Polyester', functional: [], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'chemistry-polyester.html', linkLabel: 'Polyester chemistry',
      description: 'A vivid pure orange in a wrinkle-effect finish, used where a rugged, textured, low-maintenance surface is preferred.',
      features: ['Wrinkle effect conceals surface imperfections and handling marks', 'High visual impact colour', 'Durable, low-maintenance surface']
    },
    {
      code: 'QX-HY-1021', name: 'Colza Yellow', chem: 'HY', chemName: 'Epoxy-Polyester Hybrid',
      color: 'yellow', colorLabel: 'Yellow', swatch: '#F3A505',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'hybrid', typeLabel: 'Epoxy-Polyester Hybrid', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-hybrid.html', linkLabel: 'Epoxy-polyester hybrid chemistry',
      description: 'A bright colza yellow in Qemtex’s economical hybrid system, well suited to interior appliances, shelving and equipment.',
      features: ['Cost-effective interior finish', 'Good hardness and chip resistance', 'Smooth, high-gloss flow-out']
    },
    {
      code: 'QX-HY-8017', name: 'Chocolate Brown', chem: 'HY', chemName: 'Epoxy-Polyester Hybrid',
      color: 'brown', colorLabel: 'Brown', swatch: '#45322E',
      gloss: 'semi-gloss', glossLabel: 'Semi-Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'hybrid', typeLabel: 'Epoxy-Polyester Hybrid', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-hybrid.html', linkLabel: 'Epoxy-polyester hybrid chemistry',
      description: 'A warm chocolate brown hybrid finish for interior fixtures, racking and equipment housings.',
      features: ['Balanced semi-gloss for functional interior parts', 'Good edge coverage and mechanical resistance', 'Economical for high-volume interior runs']
    },
    {
      code: 'QX-HY-9016', name: 'Traffic White', chem: 'HY', chemName: 'Epoxy-Polyester Hybrid',
      color: 'white', colorLabel: 'White', swatch: '#F6F6F6',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'hybrid', typeLabel: 'Epoxy-Polyester Hybrid', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-hybrid.html', linkLabel: 'Epoxy-polyester hybrid chemistry',
      description: 'A crisp traffic white hybrid finish, a common choice for interior appliances and light fittings.',
      features: ['Bright, consistent white for interior appliances', 'Good hardness and chip resistance', 'Cost-effective for large interior surfaces']
    },
    {
      code: 'QX-HY-7035', name: 'Light Grey', chem: 'HY', chemName: 'Epoxy-Polyester Hybrid',
      color: 'grey', colorLabel: 'Grey', swatch: '#D7D7D7',
      gloss: 'satin', glossLabel: 'Satin', finish: 'fine-texture', finishLabel: 'Fine Texture',
      type: 'hybrid', typeLabel: 'Epoxy-Polyester Hybrid', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-hybrid.html', linkLabel: 'Epoxy-polyester hybrid chemistry',
      description: 'A neutral light grey in a fine texture satin, popular for equipment enclosures and shelving systems.',
      features: ['Fine texture conceals handling marks on enclosures', 'Neutral shade suits general industrial equipment', 'Economical interior-grade hybrid']
    },
    {
      code: 'QX-EP-9005', name: 'Jet Black Epoxy', chem: 'EP', chemName: 'Epoxy',
      color: 'black', colorLabel: 'Black', swatch: '#0A0A0A',
      gloss: 'flat', glossLabel: 'Flat', finish: 'smooth', finishLabel: 'Smooth',
      type: 'epoxy', typeLabel: 'Epoxy', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-epoxy.html', linkLabel: 'Epoxy chemistry',
      description: 'A flat black epoxy for interior functional parts where chemical and corrosion resistance matter more than exterior durability.',
      features: ['Excellent chemical and corrosion resistance', 'Suited to primers and functional interior coatings', 'Not intended for exterior UV exposure']
    },
    {
      code: 'QX-EP-7042', name: 'Traffic Grey Epoxy', chem: 'EP', chemName: 'Epoxy',
      color: 'grey', colorLabel: 'Grey', swatch: '#8F9695',
      gloss: 'satin', glossLabel: 'Satin', finish: 'fine-texture', finishLabel: 'Fine Texture',
      type: 'epoxy', typeLabel: 'Epoxy', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-epoxy.html', linkLabel: 'Epoxy chemistry',
      description: 'A fine-texture grey epoxy suited to machine housings, cabinets and other interior equipment.',
      features: ['Strong chemical resistance for industrial environments', 'Fine texture conceals machining and handling marks', 'For interior use only']
    },
    {
      code: 'QX-PU-5010', name: 'Gentian Blue', chem: 'PU', chemName: 'Polyurethane',
      color: 'blue', colorLabel: 'Blue', swatch: '#0E294B',
      gloss: 'high-gloss', glossLabel: 'High Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyurethane', typeLabel: 'Polyurethane', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-polyurethane.html', linkLabel: 'Polyurethane chemistry',
      description: 'A deep gentian blue with an exceptionally smooth, high-gloss polyurethane finish for premium decorative work.',
      features: ['Refined, glass-like flow-out', 'Strong UV and chemical resistance', 'Suited to demanding decorative and functional applications']
    },
    {
      code: 'QX-PU-3003', name: 'Ruby Red', chem: 'PU', chemName: 'Polyurethane',
      color: 'red', colorLabel: 'Red', swatch: '#9B111E',
      gloss: 'high-gloss', glossLabel: 'High Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyurethane', typeLabel: 'Polyurethane', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-polyurethane.html', linkLabel: 'Polyurethane chemistry',
      description: 'A deep ruby red polyurethane finish delivering a smooth, high-gloss, showroom-quality surface.',
      features: ['High-gloss, glass-like finish', 'Strong UV and chemical resistance', 'For premium decorative and functional work']
    },
    {
      code: 'QX-AC-9006', name: 'White Aluminium', chem: 'AC', chemName: 'Acryl',
      color: 'metallic', colorLabel: 'Metallic / Silver', swatch: 'linear-gradient(135deg,#d8d8d8,#8a8a8a 45%,#f0f0f0 60%,#767676)',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'metallic-effect', finishLabel: 'Metallic Effect',
      type: 'acryl', typeLabel: 'Acryl', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-acryl.html', linkLabel: 'Acryl chemistry',
      description: 'A bright metallic aluminium effect in Qemtex’s acrylic system, developed for high visual quality decorative work.',
      features: ['Fine metallic sparkle for a premium appearance', 'Smooth, high-quality flow-out', 'Developed for demanding decorative applications']
    },
    {
      code: 'QX-AC-9011', name: 'Polished Aluminium', chem: 'AC', chemName: 'Acryl',
      color: 'metallic', colorLabel: 'Metallic / Silver', swatch: 'linear-gradient(135deg,#eaeaea,#a3a3a3 45%,#fbfbfb 60%,#8f8f8f)',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'metallic-effect', finishLabel: 'Metallic Effect',
      type: 'acryl', typeLabel: 'Acryl', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-acryl.html', linkLabel: 'Acryl chemistry',
      description: 'A bright, reflective polished-aluminium metallic effect for premium decorative and automotive-style finishes.',
      features: ['Bright, reflective metallic appearance', 'Smooth acrylic flow-out', 'Suited to selected performance-driven applications']
    },
    {
      code: 'QX-AC-8003G', name: 'Bronze Chrome', chem: 'AC', chemName: 'Acryl',
      color: 'gold', colorLabel: 'Gold', swatch: 'linear-gradient(135deg,#d4af37,#8a6d1d 45%,#f1d570 60%,#7a5c17)',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'metallic-effect', finishLabel: 'Metallic Effect',
      type: 'acryl', typeLabel: 'Acryl', functional: [], tgic: '', tgicLabel: '',
      link: 'chemistry-acryl.html', linkLabel: 'Acryl chemistry',
      description: 'A warm bronze-gold chrome effect finish, developed for distinctive, high-end decorative applications.',
      features: ['Warm metallic gold tone with chrome-like depth', 'High visual quality acrylic system', 'For decorative, performance-driven applications']
    },
    {
      code: 'QX-SD-5017', name: 'Traffic Blue Super Durable', chem: 'SD', chemName: 'Super Durable Polyester',
      color: 'blue', colorLabel: 'Blue', swatch: '#063971',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyester', typeLabel: 'Polyester', functional: ['super-durable'], functionalLabels: ['Super Durable'], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'specialty-superdurable.html', linkLabel: 'Super Durable Polyester',
      description: 'A traffic blue in Qemtex’s Super Durable polyester system, built for extended outdoor weathering on facades and architectural aluminium.',
      features: ['Qualicoat Class 2 level weathering performance', 'Extended gloss and colour retention outdoors', 'Recommended for architectural aluminium and facades']
    },
    {
      code: 'QX-SD-9010', name: 'Arctic White Super Durable', chem: 'SD', chemName: 'Super Durable Polyester',
      color: 'white', colorLabel: 'White', swatch: '#F6F3EA',
      gloss: 'matte', glossLabel: 'Matte', finish: 'fine-texture', finishLabel: 'Fine Texture',
      type: 'polyester', typeLabel: 'Polyester', functional: ['super-durable'], functionalLabels: ['Super Durable'], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'specialty-superdurable.html', linkLabel: 'Super Durable Polyester',
      description: 'A matte arctic white in the Super Durable range, giving facades and cladding long-term colour stability in harsh sun exposure.',
      features: ['Extended outdoor weathering and gloss retention', 'Fine texture suited to large architectural panels', 'Qualicoat Class 2 level performance']
    },
    {
      code: 'QX-FBE-6005', name: 'Moss Green FBE', chem: 'FBE', chemName: 'Fusion-Bonded Epoxy',
      color: 'green', colorLabel: 'Green', swatch: '#114232',
      gloss: 'flat', glossLabel: 'Flat', finish: 'smooth', finishLabel: 'Smooth',
      type: 'epoxy', typeLabel: 'Epoxy', functional: ['fbe'], functionalLabels: ['FBE'], tgic: '', tgicLabel: '',
      link: 'specialty-fbe.html', linkLabel: 'FBE (Fusion-Bonded Epoxy)',
      description: 'A moss green fusion-bonded epoxy engineered for corrosion protection on pipelines and rebar in demanding infrastructure environments.',
      features: ['Corrosion protection for buried and exposed steel', 'Applied electrostatically and fused at elevated substrate temperature', 'Suited to pipeline and rebar infrastructure']
    },
    {
      code: 'QX-FBE-7016', name: 'Anthracite FBE', chem: 'FBE', chemName: 'Fusion-Bonded Epoxy',
      color: 'grey', colorLabel: 'Grey', swatch: '#293133',
      gloss: 'flat', glossLabel: 'Flat', finish: 'smooth', finishLabel: 'Smooth',
      type: 'epoxy', typeLabel: 'Epoxy', functional: ['fbe'], functionalLabels: ['FBE'], tgic: '', tgicLabel: '',
      link: 'specialty-fbe.html', linkLabel: 'FBE (Fusion-Bonded Epoxy)',
      description: 'An anthracite fusion-bonded epoxy for pipeline and rebar corrosion protection in infrastructure applications.',
      features: ['Corrosion protection for demanding infrastructure environments', 'Fusion-bonded application for a continuous protective film', 'For pipeline and rebar use']
    },
    {
      code: 'QX-ESD-7042', name: 'Static-Dissipative Grey', chem: 'ESD', chemName: 'ESD / Anti-Static',
      color: 'grey', colorLabel: 'Grey', swatch: '#8F9695',
      gloss: 'satin', glossLabel: 'Satin', finish: 'smooth', finishLabel: 'Smooth',
      type: 'epoxy', typeLabel: 'Epoxy', functional: ['esd'], functionalLabels: ['ESD / Anti-Static'], tgic: '', tgicLabel: '',
      link: 'specialty-esd.html', linkLabel: 'ESD / Anti-Static coatings',
      description: 'A satin grey functional coating engineered for static control in electronics, cleanrooms and controlled environments.',
      features: ['Controlled static dissipation for sensitive environments', 'Suited to electronics manufacturing and cleanrooms', 'Satin finish for functional flooring and equipment']
    },
    {
      code: 'QX-ESD-9005', name: 'Static-Dissipative Black', chem: 'ESD', chemName: 'ESD / Anti-Static',
      color: 'black', colorLabel: 'Black', swatch: '#0A0A0A',
      gloss: 'flat', glossLabel: 'Flat', finish: 'smooth', finishLabel: 'Smooth',
      type: 'epoxy', typeLabel: 'Epoxy', functional: ['esd'], functionalLabels: ['ESD / Anti-Static'], tgic: '', tgicLabel: '',
      link: 'specialty-esd.html', linkLabel: 'ESD / Anti-Static coatings',
      description: 'A flat black anti-static coating for equipment and flooring in static-sensitive electronics and cleanroom environments.',
      features: ['Static control for electronics manufacturing', 'Flat finish suited to functional equipment', 'For controlled environments where static matters']
    },
    {
      code: 'QX-AM-9010', name: 'Antimicrobial White', chem: 'AM', chemName: 'Antimicrobial',
      color: 'white', colorLabel: 'White', swatch: '#F1ECE1',
      gloss: 'gloss', glossLabel: 'Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'hybrid', typeLabel: 'Epoxy-Polyester Hybrid', functional: ['antimicrobial'], functionalLabels: ['Antimicrobial'], tgic: '', tgicLabel: '',
      link: 'specialty-antimicrobial.html', linkLabel: 'Antimicrobial coatings',
      description: 'A clean white antimicrobial coating providing surface protection for healthcare, food-handling and high-touch environments.',
      features: ['Built-in antimicrobial surface protection', 'Suited to healthcare and food-handling equipment', 'Bright, easy-to-inspect white finish']
    },
    {
      code: 'QX-AM-7035', name: 'Antimicrobial Light Grey', chem: 'AM', chemName: 'Antimicrobial',
      color: 'grey', colorLabel: 'Grey', swatch: '#D7D7D7',
      gloss: 'semi-gloss', glossLabel: 'Semi-Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'hybrid', typeLabel: 'Epoxy-Polyester Hybrid', functional: ['antimicrobial'], functionalLabels: ['Antimicrobial'], tgic: '', tgicLabel: '',
      link: 'specialty-antimicrobial.html', linkLabel: 'Antimicrobial coatings',
      description: 'A light grey antimicrobial finish for high-touch fixtures and equipment in healthcare and food environments.',
      features: ['Built-in antimicrobial surface protection', 'Neutral shade for general fixtures and equipment', 'Semi-gloss finish for easy cleaning']
    },
    {
      code: 'QX-AG-9005', name: 'Anti-Graffiti Black', chem: 'AG', chemName: 'Anti-Graffiti',
      color: 'black', colorLabel: 'Black', swatch: '#0A0A0A',
      gloss: 'high-gloss', glossLabel: 'High Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyurethane', typeLabel: 'Polyurethane', functional: ['anti-graffiti'], functionalLabels: ['Anti-Graffiti'], tgic: '', tgicLabel: '',
      link: 'specialty-antigraffiti.html', linkLabel: 'Anti-Graffiti coatings',
      description: 'A high-gloss black easy-clean finish developed for transport and public infrastructure exposed to graffiti and vandalism.',
      features: ['Easy-clean surface resists graffiti and marker inks', 'High-gloss polyurethane base for a durable finish', 'Suited to transport and public infrastructure']
    },
    {
      code: 'QX-AG-9010', name: 'Anti-Graffiti White', chem: 'AG', chemName: 'Anti-Graffiti',
      color: 'white', colorLabel: 'White', swatch: '#F6F6F6',
      gloss: 'high-gloss', glossLabel: 'High Gloss', finish: 'smooth', finishLabel: 'Smooth',
      type: 'polyurethane', typeLabel: 'Polyurethane', functional: ['anti-graffiti'], functionalLabels: ['Anti-Graffiti'], tgic: '', tgicLabel: '',
      link: 'specialty-antigraffiti.html', linkLabel: 'Anti-Graffiti coatings',
      description: 'A high-gloss white easy-clean finish for public infrastructure surfaces exposed to graffiti and repeated cleaning.',
      features: ['Easy-clean surface resists graffiti and marker inks', 'High-gloss finish withstands repeated cleaning cycles', 'Suited to public infrastructure and transport']
    },
    {
      code: 'QX-HR-9005', name: 'Heat-Resistant Black', chem: 'HR', chemName: 'Heat-Resistant',
      color: 'black', colorLabel: 'Black', swatch: '#0A0A0A',
      gloss: 'flat', glossLabel: 'Flat', finish: 'fine-texture', finishLabel: 'Fine Texture',
      type: 'polyester', typeLabel: 'Polyester', functional: ['heat-resistant'], functionalLabels: ['Heat-Resistant'], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'specialty-heatresistant.html', linkLabel: 'Heat-Resistant coatings',
      description: 'A flat black heat-resistant coating developed to withstand elevated temperatures on exhausts, radiators and similar equipment.',
      features: ['Withstands sustained elevated operating temperatures', 'Fine texture suited to functional metal components', 'For exhausts, radiators and high-temperature equipment']
    },
    {
      code: 'QX-HR-8017', name: 'Heat-Resistant Bronze', chem: 'HR', chemName: 'Heat-Resistant',
      color: 'brown', colorLabel: 'Brown', swatch: '#755C48',
      gloss: 'satin', glossLabel: 'Satin', finish: 'fine-texture', finishLabel: 'Fine Texture',
      type: 'polyester', typeLabel: 'Polyester', functional: ['heat-resistant'], functionalLabels: ['Heat-Resistant'], tgic: 'tgic-free', tgicLabel: 'TGIC-Free',
      link: 'specialty-heatresistant.html', linkLabel: 'Heat-Resistant coatings',
      description: 'A bronze heat-resistant finish for equipment and components that see sustained high operating temperatures.',
      features: ['Withstands sustained elevated operating temperatures', 'Satin, fine-texture finish for functional parts', 'For high-temperature industrial equipment']
    },
    {
      code: 'QX-ZN-7016', name: 'Zinc-Rich Grey Primer', chem: 'ZN', chemName: 'Zinc-Rich Primer',
      color: 'grey', colorLabel: 'Grey', swatch: '#8F9695',
      gloss: 'flat', glossLabel: 'Flat', finish: 'smooth', finishLabel: 'Smooth',
      type: 'epoxy', typeLabel: 'Epoxy', functional: ['zinc-rich'], functionalLabels: ['Zinc-Rich Primer'], tgic: '', tgicLabel: '',
      link: 'specialty-zincrich.html', linkLabel: 'Zinc-Rich Primers',
      description: 'A zinc-rich epoxy primer providing heavy-duty corrosion protection as the first coat in a multi-coat protective system.',
      features: ['Heavy-duty corrosion protection for steel substrates', 'Designed as the primer coat in a multi-coat system', 'Suited to demanding structural and infrastructure work']
    }
  ];

  PRODUCTS.forEach(function (p) {
    if (!p.functionalLabels) p.functionalLabels = [];
    if (p.tgicLabel === undefined) p.tgicLabel = '';
  });

  function getGlossRange(glossKey) { return GLOSS_RANGE[glossKey] || ''; }
  function findByCode(code) {
    if (!code) return null;
    var upper = String(code).toUpperCase();
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].code.toUpperCase() === upper) return PRODUCTS[i];
    }
    return null;
  }

  global.QEMTEX_PRODUCTS = PRODUCTS;
  global.QEMTEX_GLOSS_RANGE = getGlossRange;
  global.QEMTEX_FIND_PRODUCT = findByCode;
})(window);
