insert into articles (title, slug, excerpt, content, published_at)
values
  (
    'Preventive EMC in Early System Design',
    'preventive-emc-early-system-design',
    'How to reduce late-stage EMC issues by introducing control points early in architecture decisions.',
    'Electromagnetic compatibility should be addressed before major design freeze decisions. A preventive method reduces redesign loops and keeps technical margins under control throughout the program.',
    '2026-02-20'
  ),
  (
    'Grounding Networks for Industrial Equipment',
    'grounding-networks-industrial-equipment',
    'A practical overview of grounding topology choices and their impact on conducted disturbances.',
    'Grounding topology directly influences return current paths and conducted susceptibility. Early reviews of bonding points and shielding interfaces improve integration robustness and reduce late surprises.',
    '2026-01-18'
  ),
  (
    'Magnetic Cleanliness in Sensitive Payloads',
    'magnetic-cleanliness-sensitive-payloads',
    'Managing magnetic perturbations and susceptible equipment before AIT phases.',
    'Magnetic cleanliness is difficult to recover late in development. A structured approach identifies magnetic emitters, sensitive sensors, and architecture constraints at system level before integration.',
    '2025-12-04'
  )
on conflict (slug) do nothing;

insert into publications (title, event_name, year, summary)
values
  (
    'M4U method for early-stage satellite EMC modeling with uncertainty handling',
    'EMC & SI Expert Day',
    2025,
    'Multi-solver approach dedicated to early design trade-offs in aerospace systems.'
  ),
  (
    'Preventive EMC analysis for UHF/L/S band interference scenarios',
    'CNES Expert Community',
    2024,
    'Methodology focused on preventing decimetric interference during architecture phases.'
  ),
  (
    'Sensitivity Analysis Framework for PCB EMC and Signal Integrity',
    'URSI AT RASC',
    2024,
    'Framework for evaluating uncertainty-driven margin drift in PCB-level EMC studies.'
  )
on conflict do nothing;
