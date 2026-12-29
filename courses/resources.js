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
        desc: "Applying static and fatigue failure criteria to shaft design." },
      { title: "Why Jacks Hold: Power Screws and Self-Locking", url: "/courses/machine-design-1/why-jacks-hold.html", type: "Interactive lab", topic: "Screws & fasteners",
        desc: "Crankable scissor jack showing when a power screw self-locks (φ > λ), the unrolled-thread ramp, raise/lower torque, efficiency curve and hydraulic jacks." },
      { title: "Conical Frusta Lab: Member Stiffness in Bolted Joints", url: "/courses/machine-design-1/conical-frusta-lab.html", type: "Interactive lab", topic: "Screws & fasteners",
        desc: "Pressure-cone model for km: bolt size, plates, materials and cone angle, joint constant C, force-deflection diagram, Wileman comparison and derivation." },
      { title: "Bolt Threads and Frusta: A Solved Bolted Joint", url: "/courses/machine-design-1/bolt-threads-and-frusta.html", type: "Worked example", topic: "Screws & fasteners",
        desc: "M16 class 8.8 joint solved step by step: bolt and member stiffness, joint constant, preload, safety factors, tightening torque and thread stresses, with a six-question quiz." },
      { title: "Wahl and Bergsträsser Factors in Helical Compression Springs", url: "/courses/machine-design-1/wahl-bergstrasser-factors.html", type: "Interactive lecture", topic: "Springs Design",
        desc: "Compressing 3D spring with a live spring index, shear-stress build-up on the wire section, KW and KB compared, a static and fatigue design check, and practice questions." },
      { title: "Compression Spring Designer", url: "/courses/machine-design-1/compression-spring-designer.html", type: "Design calculator", topic: "Springs Design",
        desc: "Design a static helical compression spring: compare trial wire sizes, see why each is accepted or rejected, squeeze the spring to scale and follow the worked equations." }
    ]
  },

  "materials-science": {
    title: "Materials Science for Mechanical Engineers",
    code: "",
    summary: "Structure, imperfections, diffusion, mechanical properties and phase diagrams of engineering materials.",
    resources: [
      { title: "Interstitial Sites & Why Steel Can Be Hardened", url: "https://7299yd8oyzo0y1kdad3kfz62hzmv14cw.pastehtml.dev/", type: "Interactive explainer", topic: "Crystal structures",
        desc: "Interstitial sites in metal crystal lattices and why they make steel hardenable." },
      { title: "Edge and Screw Dislocations", url: "https://99al6q4p5pbcfh99h749i1fy5t8nmozw.pastehtml.dev/", type: "Interactive explainer", topic: "Imperfections in solids",
        desc: "Interactive explainer on edge and screw dislocations in crystalline solids." },
      { title: "Bulk Defects and Atomic Vibrations", url: "https://ovka6kr56wal7s1lnhp84h55bmcprsog.pastehtml.dev/", type: "Interactive explainer", topic: "Imperfections in solids",
        desc: "Volume (bulk) defects and atomic vibrations as imperfections in solids." },
      { title: "Measuring Grain Size: Intercept and ASTM Comparison Methods", url: "https://2feemtxt2rinpi6ol001xk1efozqdmpc.pastehtml.dev/", type: "Interactive explainer", topic: "Imperfections in solids",
        desc: "The intercept method and the ASTM comparison method for measuring grain size." },
      { title: "Case Hardening of Gears: Diffusion in Action", url: "https://3u7gus4gc7s8f27yarhfusu3dk4twq3k.pastehtml.dev/", type: "Interactive lecture", topic: "Diffusion",
        desc: "Diffusion applied to the case hardening of steel gears." },
      { title: "Design the Boron Diffusion That Makes a Silicon Diode", url: "https://dpu2w2ue8prplhk3c0st7wl7i59nk082.pastehtml.dev/", type: "Design problem", topic: "Diffusion",
        desc: "A diffusion design problem: the boron doping step that forms a silicon diode." },
      { title: "Mechanical Properties of Metals", url: "https://w9hsac947bu6im352pcabrifxhhfcaga.pastehtml.dev/", type: "Interactive lecture", topic: "Mechanical properties",
        desc: "Interactive lecture on the mechanical properties of metals." },
      { title: "Slip Systems Explorer", url: "/courses/materials-science/slip-systems.html", type: "Interactive lab", topic: "Dislocations & strengthening",
        desc: "Turnable FCC, BCC and HCP cells with slip planes and directions, a slip-system counting tool, packing densities and a Schmid's-law calculator." },
      { title: "Phase Diagrams: From Elements to Iron-Carbon", url: "https://3ybse1mr161elkacztkh3ic94iggbimj.pastehtml.dev/", type: "Infographic", topic: "Phase diagrams",
        desc: "Visual summary of phase diagrams, from single elements to the iron-carbon diagram." },
      { title: "Phase Diagrams: Read the Map, Predict the Metal", url: "/courses/materials-science/phase-diagrams.html", type: "Interactive lecture", topic: "Phase diagrams",
        desc: "Draggable Pb-Sn, Cu-Ni, Cu-Ag, Cu-Zn and Mg-Pb diagrams with tie lines, lever rule and live microstructures, the Gibbs phase rule and a practice quiz." },
      { title: "The Iron-Carbon System: From Hot Austenite to Steel", url: "/courses/materials-science/iron-carbon-system.html", type: "Interactive lecture", topic: "Phase diagrams",
        desc: "Cool hypoeutectoid, eutectoid and hypereutectoid steels and watch the microstructure form, with lever-rule working, cooling rate, alloying elements and a quiz." }
    ]
  },

  "rapid-prototyping": {
    title: "Rapid Prototyping",
    code: "0914530",
    summary: "Additive manufacturing processes, geometric modelling for AM, mesh and file preparation, and design for additive manufacturing.",
    resources: [
      { title: "NURBS Curve Lab", url: "https://ojnpznl2oyrlsp510j1btzaw6f9gvmdo.pastehtml.dev/", type: "Interactive lab", topic: "Geometric modelling",
        desc: "Drag control points, set weights and knot vectors, and view basis functions, curvature comb and STL-style faceting." },
      { title: "Shape the Load Path: Topology Optimization", url: "/courses/rapid-prototyping/shape-the-load-path.html", type: "Interactive lab", topic: "Generative design",
        desc: "Set loads, supports and a material budget, watch the stiffest shape form live, then compare saved designs on a mass against flexibility chart. Includes three class activities." },
      { title: "From CAD Model to 3D Printer", url: "/courses/rapid-prototyping/cad-to-3d-printer.html", type: "Interactive infographic", topic: "From CAD to print",
        desc: "One flanged bushing followed from design and mesh export through orientation, slicing and G-code, with a working mini slicer and a pre-print checklist." },
      { title: "G-code: Reading a 3D Printer's Program", url: "/courses/rapid-prototyping/g-code.html", type: "Interactive lecture", topic: "G-code",
        desc: "Take a G-code line apart, work out what a short program draws, compare absolute and relative moves, and play a full 29-command print step by step." },
      { title: "3D Printer Firmware: Main Ideas", url: "/courses/rapid-prototyping/printer-firmware.html", type: "Interactive lecture", topic: "Printer firmware",
        desc: "How firmware turns a G-code line into motor pulses, Marlin, Klipper and RepRapFirmware compared, and what happens when a thermistor slips out." },
      { title: "Why Prints Fail: the Test Boat Atlas", url: "/courses/rapid-prototyping/print-failures.html", type: "Interactive lab", topic: "Print quality",
        desc: "Change material and printer settings and watch nineteen defects appear on the 3DBenchy boat, each with its cause, its fix and a source." }
    ]
  }
};
