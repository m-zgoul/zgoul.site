/*
  Course resources for zgoul.site
  ---------------------------------
  To post a new link: add one entry { title, url, type, topic, desc } to the
  "resources" list of the right course, then commit. The page updates by itself.
  Links appear in the order they are listed here.
*/
window.COURSES = {
  "machine-design-1": {
    title: "Machine Design I",
    code: "",
    summary: "Stress analysis, failure theories for static loading, fatigue failure under variable loading, and shaft design.",
    resources: [
      { title: "Column Buckling Lab", url: "https://03zmtglwpgzjs1ywvu862b4e4up5wt1m.pastehtml.dev/", type: "Interactive lab", topic: "Columns & stability",
        desc: "Animated Euler vs Johnson columns, a design lab with a live critical-stress chart, end conditions and worked examples." },
      { title: "Stress Concentration Lab", url: "https://oghw0cwxioi9ea81rr92l1ldj0y320md.pastehtml.dev/", type: "Interactive lab", topic: "Stress concentration",
        desc: "Animated Kirsch stress field, Inglis ellipse explorer, Kt calculator with chart lookups, and a ductile vs brittle static-loading demo." },
      { title: "Ductile vs Brittle Lab", url: "https://ho6dh4jnau14vvdnsbyrb29co0x7bke4.pastehtml.dev/", type: "Interactive lab", topic: "Static failure",
        desc: "Live tensile test with toughness, fracture modes in tension, torsion and compression, a material classifier and the Charpy transition." },
      { title: "Tresca Yield Lab", url: "https://wb9edipz6pjs9ocwymhpczr652zdswmo.pastehtml.dev/", type: "Interactive lab", topic: "Static failure",
        desc: "Maximum-shear-stress criterion: 3D principal-stress space, hexagon with load line, linked Mohr's circles and von Mises comparison." },
      { title: "Distortion-Energy Theory", url: "https://k6oy6b3prplk61b9afq3g9rxvf1xu99t.pastehtml.dev/", type: "Interactive lecture", topic: "Static failure",
        desc: "Von Mises criterion: plane-stress calculator, DE ellipse vs Tresca hexagon, energy split, derivation, worked example and self-check." },
      { title: "Hydrostatic and Deviatoric Stress", url: "https://e8esrkzxqijvreuc2h8ariox4716twaz.pastehtml.dev/", type: "Interactive lecture", topic: "Static failure",
        desc: "Splits any 3D stress state into hydrostatic and deviatoric parts, with Mohr's circles and the role of each part in yield and fracture." },
      { title: "Module 4: Fatigue Failure Resulting from Variable Loading", url: "https://8peu4uk5knc9q0n410kpony2849pw5e1.pastehtml.dev/", type: "Lecture module", topic: "Fatigue",
        desc: "Lecture module on fatigue failure of machine elements under variable loading." },
      { title: "Fatigue Failure Criteria", url: "https://8jga7zsxpb4ma1p0utfvr1san4o2ujpm.pastehtml.dev/", type: "Interactive lecture", topic: "Fatigue",
        desc: "Failure criteria for fluctuating stresses in fatigue design." },
      { title: "Shaft Design: Static and Fatigue", url: "https://h0glbbpf6dysqh5igr3en5k1yufbbeon.pastehtml.dev/", type: "Interactive lecture", topic: "Shafts",
        desc: "Applying static and fatigue failure criteria to shaft design." }
    ]
  },

  "materials-science": {
    title: "Materials Science for Mechanical Engineers",
    code: "",
    summary: "Structure, imperfections, diffusion, mechanical properties and phase diagrams of engineering materials.",
    resources: [
      { title: "Edge and Screw Dislocations", url: "https://claude.ai/artifact/2B9aSe3ufNkGYCHvhLkWKj", type: "Interactive explainer", topic: "Imperfections in solids",
        desc: "Interactive explainer on edge and screw dislocations in crystalline solids." },
      { title: "Bulk Defects and Atomic Vibrations", url: "https://claude.ai/artifact/57xVQ8wxVfw1qQk1mNXyfw", type: "Interactive explainer", topic: "Imperfections in solids",
        desc: "Volume (bulk) defects and atomic vibrations as imperfections in solids." },
      { title: "Measuring Grain Size: Intercept and ASTM Comparison Methods", url: "https://claude.ai/artifact/LVwi28vZAJHT4N73ocgTXF", type: "Interactive explainer", topic: "Imperfections in solids",
        desc: "The intercept method and the ASTM comparison method for measuring grain size." },
      { title: "Case Hardening of Gears: Diffusion in Action", url: "https://claude.ai/artifact/3KouzyADEr5F8Q9Gw79Kg2", type: "Interactive lecture", topic: "Diffusion",
        desc: "Diffusion applied to the case hardening of steel gears." },
      { title: "Silicon Doping Design Problem", url: "https://claude.ai/artifact/AvaEwRP5wJj21VL5WK7uPZ", type: "Design problem", topic: "Diffusion",
        desc: "A diffusion design problem on doping silicon." },
      { title: "Mechanical Properties of Metals", url: "https://claude.ai/artifact/4Fs8fx8unEzXCvc59fgwEC", type: "Interactive lecture", topic: "Mechanical properties",
        desc: "Interactive lecture on the mechanical properties of metals." },
      { title: "Phase Diagrams: From Elements to Iron-Carbon", url: "https://claude.ai/artifact/VBWeVXEZFuB3ap4k87Frfr", type: "Infographic", topic: "Phase diagrams",
        desc: "Visual summary of phase diagrams, from single elements to the iron-carbon diagram." }
    ]
  },

  "rapid-prototyping": {
    title: "Rapid Prototyping",
    code: "0914530",
    summary: "Additive manufacturing processes, geometric modelling for AM, mesh and file preparation, and design for additive manufacturing.",
    resources: [
      { title: "NURBS Curve Lab", url: "https://claude.ai/artifact/NV9HxsaPWs79ptSgiabYSu", type: "Interactive lab", topic: "Geometric modelling",
        desc: "Drag control points, set weights and knot vectors, and view basis functions, curvature comb and STL-style faceting." }
    ]
  }
};
