const studyTables = [
  {
    "id": "shock",
    "title": "Types of Shock",
    "headers": [
      "Shock type",
      "Heart rate",
      "Blood pressure",
      "Respiratory rate",
      "Urine output",
      "Temperature",
      "Skin",
      "Other signs and symptoms"
    ],
    "widths": [
      14,
      9,
      9,
      10,
      9,
      11,
      13,
      25
    ],
    "rows": [
      {
        "heading": "Hypovolemic",
        "note": "Reduced circulating volume.",
        "cells": [
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "No change"
          ],
          [
            "Pale, cool, clammy"
          ],
          [
            "Anxiety, thirst, syncope, weakness, confusion, dizziness, weak pulse"
          ]
        ]
      },
      {
        "heading": "Cardiogenic",
        "note": "Decreased pumping ability of the heart.",
        "cells": [
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "No change"
          ],
          [
            "Pale, cool, clammy"
          ],
          [
            "Chest discomfort, syncope, JVD, pulmonary edema, orthopnea"
          ]
        ]
      },
      {
        "heading": "Anaphylactic",
        "note": "Severe allergic reaction.",
        "cells": [
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "Increased or decreased"
          ],
          [
            "Decreased"
          ],
          [
            "No change"
          ],
          [
            "Flushed, swollen, itchy"
          ],
          [
            "Urticaria, pruritus, decreased LOC, bronchoconstriction"
          ]
        ]
      },
      {
        "heading": "Neurogenic",
        "note": "Severe central nervous system damage.",
        "cells": [
          [
            "Decreased"
          ],
          [
            "Decreased"
          ],
          [
            "Increased"
          ],
          [
            "No bladder control"
          ],
          [
            "Increased or decreased"
          ],
          [
            "Warm, flushed, dry"
          ],
          [
            "Paralysis distal to injury site"
          ]
        ]
      },
      {
        "heading": "Obstructive",
        "note": "Physical obstruction of large vessels or heart.",
        "cells": [
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "Decreased"
          ],
          [
            "Extremities pale and cool"
          ],
          [
            "Muffled heart sounds, JVD, decreased LOC, signs of poor perfusion"
          ]
        ]
      },
      {
        "heading": "Septic",
        "note": "Extreme immune system response to an infection.",
        "cells": [
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "Increased"
          ],
          [
            "Decreased"
          ],
          [
            "≥38°C or <36°C"
          ],
          [
            "Flushed, then pale and cool"
          ],
          [
            "Bounding pulse, altered LOC"
          ]
        ]
      }
    ],
    "note": "JVD = jugular venous distention. LOC = level of consciousness."
  },
  {
    "id": "sepsis",
    "title": "SIRS, Sepsis and Septic Shock",
    "headers": [
      "Section",
      "SIRS",
      "Sepsis",
      "Septic shock"
    ],
    "widths": [
      17,
      27,
      28,
      28
    ],
    "sectionFilters": "rows",
    "rows": [
      {
        "heading": "What you see",
        "cells": [
          [
            "Temperature <36°C or >38°C.",
            "Heart rate >90 bpm.",
            "Respiratory rate >20 breaths/min or pCO₂ <32 mmHg.",
            "White blood cell count <4,000 or >12,000.",
            "Patient feels unwell and looks somewhat sick, hot, and diaphoretic."
          ],
          [
            "Hypotension with systolic blood pressure <90 mmHg or mean arterial pressure <60 mmHg.",
            "Hyperglycemia in the absence of diabetes.",
            "Altered mental state.",
            "Hypoxemia with oxygen saturation <92%.",
            "Acute oliguria with urine output <0.5 mL/kg/hr.",
            "Coagulopathy with INR >1.5, PTT >60 seconds, or platelets <100.",
            "Serum lactate >2 mmol/L (some literature says 4 mmol/L).",
            "Patient looks very sick and feels horrible. Skin may now be cool to the touch."
          ],
          [
            "Ongoing, profound hypotension despite fluid and antimicrobial administration.",
            "Profound metabolic acidosis.",
            "Decreasing level of consciousness or coma.",
            "Risk of losing the airway.",
            "Patient looks very ill, pale, cool, edematous, and unresponsive."
          ]
        ]
      },
      {
        "heading": "What is happening",
        "cells": [
          [
            "Infection is no longer localized.",
            "The systemic response to circulating cytokines, toxins, TNF, etc., causes vasodilation and decreases end-organ perfusion and oxygenation. Respiratory rate and heart rate increase to compensate.",
            "Metabolic demands are increasing.",
            "Mild metabolic acidosis may occur."
          ],
          [
            "Inflammatory mediators continue to be produced.",
            "The coagulation cascade is now systemic.",
            "Cardiac output and oxygenation decrease further, and blood is shunted away from most organs.",
            "Capillary leakage worsens. Metabolic acidosis is present.",
            "Compensatory mechanisms are fully taxed.",
            "Profound systemic vasodilation."
          ],
          [
            "Compensatory mechanisms are overwhelmed.",
            "The inflammatory and immune response to infection is out of control.",
            "Multiple organ failure is in progress.",
            "Metabolic demands are extremely high.",
            "The patient cannot maintain airway and oxygenation needs.",
            "Refractory vasodilation.",
            "Clotting factors are used up, and the patient may bleed (DIC)."
          ]
        ]
      },
      {
        "heading": "What needs to be done",
        "cells": [
          [
            "Assess airway, breathing, and circulation (ABCs). The patient may need oxygen therapy.",
            "Inform the physician team.",
            "Check vital signs every 2–4 hours and perform a head-to-toe assessment.",
            "Collect blood, urine, and sputum cultures.",
            "Ensure IVs are at least 20G and patent.",
            "Obtain serum lactate, CBC, renal profile, and CBGs.",
            "Prepare for antimicrobials.",
            "Keep the patient and family informed."
          ],
          [
            "Assess ABCs. The patient will need oxygen.",
            "Give IV fluid boluses. More than one IV site is needed.",
            "Check vital signs at least hourly.",
            "Obtain serum INR and PTT, liver enzymes, ABGs, CK, etc.",
            "Perform a head-to-toe assessment every 4 hours and focused cardiovascular and respiratory assessments hourly.",
            "Insert a Foley catheter and monitor urine output hourly.",
            "Keep the patient and family informed."
          ],
          [
            "Maintain ABCs. Check vital signs every 15 minutes and monitor oxygen saturation continuously.",
            "Assist the critical care team as the patient is prepared for transfer to the ICU.",
            "The patient may need intubation on the ward.",
            "Give an accurate and thorough report to the ICU nurse.",
            "Notify the patient and family members of the transfer."
          ]
        ]
      }
    ],
    "note": "SIRS = systemic inflammatory response syndrome."
  },
  {
    "id": "shock-by-system",
    "title": "Shock by System",
    "headers": [
      "Shock type",
      "Cardiovascular system",
      "Respiratory system",
      "Renal system",
      "Skin",
      "Neurological system",
      "Gastrointestinal system",
      "Diagnostic findings"
    ],
    "widths": [13, 14, 14, 9, 10, 13, 12, 15],
    "sectionFilters": "columns",
    "rows": [
      {
        "heading": "Cardiogenic shock",
        "cells": [
          ["Tachycardia", "Decreased BP", "Decreased SV and CO", "Increased SVR, PAWP, and CVP", "Decreased capillary refill"],
          ["Tachypnea", "Crackles", "Cyanosis"],
          ["Increased sodium and water retention", "Decreased renal blood flow", "Decreased urine output"],
          ["Pallor", "Cool, clammy skin"],
          ["Decreased cerebral perfusion with anxiety, confusion, and agitation"],
          ["Decreased bowel sounds", "Nausea and vomiting"],
          ["Increased cardiac biomarkers", "Increased B-type natriuretic peptide (BNP)", "Increased blood glucose", "Increased BUN", "ECG findings such as dysrhythmias", "Echocardiogram findings such as left ventricular dysfunction", "Chest X-ray findings such as pulmonary infiltrates"]
        ]
      },
      {
        "heading": "Hypovolemic shock",
        "cells": [
          ["Tachycardia", "Decreased preload", "Decreased CO, CVP, and PAWP", "Increased SVR", "Decreased capillary refill"],
          ["Tachypnea progressing to bradypnea (late)"],
          ["Decreased urine output"],
          ["Pallor", "Cool, clammy skin"],
          ["Decreased cerebral perfusion with anxiety, confusion, and agitation"],
          ["Absent bowel sounds"],
          ["Decreased hematocrit", "Decreased hemoglobin", "Increased lactate", "Increased urine specific gravity", "Electrolyte changes"]
        ]
      },
      {
        "heading": "Neurogenic shock",
        "cells": [
          ["Bradycardia", "Decreased BP", "Decreased CO, CVP, and SVR", "Decreased or increased temperature"],
          ["Respiratory dysfunction related to the level of injury"],
          ["Bladder dysfunction"],
          ["Decreased skin perfusion", "Cool or warm skin", "Dry skin"],
          ["Flaccid paralysis below the level of the lesion", "Loss of reflex activity"],
          ["Bowel dysfunction"],
          []
        ]
      },
      {
        "heading": "Anaphylactic shock",
        "cells": [
          ["Tachycardia", "Increased CO", "Decreased CVP and PAWP", "Chest pain", "Third spacing of fluid"],
          ["Shortness of breath", "Edema of the larynx and epiglottis", "Wheezing", "Stridor", "Rhinitis"],
          ["Incontinence"],
          ["Flushing", "Pruritus", "Urticaria", "Angioedema"],
          ["Anxiety", "Feeling of impending doom", "Confusion", "Decreased LOC", "Metallic taste"],
          ["Cramping", "Abdominal pain", "Nausea", "Vomiting", "Diarrhea"],
          ["Sudden onset", "History of allergies", "Exposure to contrast media"]
        ]
      },
      {
        "heading": "Septic shock",
        "cells": [
          ["Tachycardia", "Decreased or increased temperature", "Myocardial dysfunction", "Biventricular dilation", "Decreased ejection fraction"],
          ["Hyperventilation", "Crackles", "Respiratory alkalosis progressing to respiratory acidosis", "Hypoxemia", "Respiratory failure", "ARDS", "Pulmonary hypertension"],
          ["Decreased urine output"],
          ["Warm and flushed skin becoming cool and mottled (late)"],
          ["Change in mental status (e.g., confusion)", "Agitation", "Coma (late)"],
          ["GI bleeding", "Paralytic ileus"],
          ["Increased or decreased WBC count", "Decreased platelets", "Increased lactate", "Increased blood glucose", "Increased procalcitonin", "Increased urine specific gravity", "Decreased urine sodium", "Positive blood cultures"]
        ]
      },
      {
        "heading": "Obstructive shock",
        "cells": [
          ["Tachycardia", "Decreased BP", "Decreased preload", "Decreased CO", "Increased SVR and CVP"],
          ["Tachypnea progressing to bradypnea (late)", "Shortness of breath"],
          ["Decreased urine output"],
          ["Pallor", "Cool, clammy skin"],
          ["Decreased cerebral perfusion with anxiety, confusion, and agitation"],
          ["Decreased to absent bowel sounds"],
          ["Findings specific to the cause of obstruction"]
        ]
      }
    ],
    "note": "Adapted from Table 69.4, “Clinical Presentation in the Major Types of Shock,” p. 1733. A dash marks a blank cell in the source.\nARDS = acute respiratory distress syndrome • BP = blood pressure • BUN = blood urea nitrogen • CO = cardiac output • CVP = central venous pressure • ECG = electrocardiogram • GI = gastrointestinal • LOC = level of consciousness • PAWP = pulmonary artery wedge pressure • SV = stroke volume • SVR = systemic vascular resistance • WBC = white blood cell"
  }
];
