
type Position = { x: number; y: number; z: number };

export const MUSCLE_POSITIONS: { [key: string]: Position } = {
    // Head/Neck
    'Suboccipitals (SO)': { x: 0, y: 95, z: -10 },
    'Neck Extensors': { x: 0, y: 90, z: -15 },
    'Neck Flexors': { x: 0, y: 90, z: 15 },
    'Masseter': { x: 20, y: 98, z: 20 },
    'Sternocleidomastoid (SCM)': { x: 15, y: 92, z: 25 },
    'Splenius Capitis (SC)': { x: 0, y: 93, z: -12 },
    'Longus Colli': { x: 0, y: 90, z: 10 },
    'Scalenes': { x: 18, y: 88, z: 15 },
    'Digastric': { x: 0, y: 95, z: 20 },
    'Cervical Multifidus': { x: 5, y: 90, z: -18 },

    // Shoulders/Upper Back
    'Upper Trapezius (UT)': { x: 20, y: 85, z: -10 },
    'Middle Trapezius': { x: 10, y: 75, z: -20 },
    'Lower Trapezius': { x: 10, y: 65, z: -20 },
    'Rhomboids': { x: 8, y: 75, z: -22 },
    'Levator Scapulae (LS)': { x: 15, y: 87, z: -15 },
    'Deltoids': { x: 35, y: 80, z: 0 },
    'Anterior Deltoid': { x: 35, y: 80, z: 10 },
    'Medial Deltoid': { x: 35, y: 80, z: 0 },
    'Middle Deltoid': { x: 35, y: 80, z: 0 },
    'Posterior Deltoid': { x: 35, y: 80, z: -10 },
    'Supraspinatus (SS)': { x: 30, y: 82, z: -10 },
    'Infraspinatus (IS)': { x: 30, y: 78, z: -15 },
    'Teres Minor': { x: 32, y: 76, z: -15 },
    'Teres Major (TM)': { x: 32, y: 74, z: -10 },
    'Subscapularis (SSC)': { x: 30, y: 78, z: -5 },

    // Chest/Arms
    'Pectoralis Major (Pec Major)': { x: 20, y: 75, z: 20 },
    'Pectoralis Minor (Pec Minor)': { x: 20, y: 78, z: 15 },
    'Pectoralis Clavicular (Pec Clavicular)': { x: 20, y: 80, z: 20 },
    'Serratus Anterior (SA)': { x: 30, y: 65, z: 10 },
    'Biceps': { x: 40, y: 70, z: 10 },
    'Triceps': { x: 40, y: 70, z: -10 },
    'Coracobrachialis': { x: 35, y: 75, z: 5 },

    // Core/Back
    'Latissimus Dorsi (Lats)': { x: 25, y: 50, z: -25 },
    'Abdominals (Abs)': { x: 0, y: 40, z: 25 },
    'Rectus Abdominis (RA)': { x: 0, y: 40, z: 28 },
    'External Oblique (EO)': { x: 20, y: 40, z: 20 },
    'Internal Oblique (IO)': { x: 20, y: 40, z: 15 },
    'Diaphragm': { x: 0, y: 55, z: 0 },
    'Erector Spinae': { x: 0, y: 40, z: -30 },
    'Quadratus Lumborum (QL)': { x: 15, y: 30, z: -25 },
    'Psoas': { x: 10, y: 30, z: 0 },
    'Iliacus': { x: 15, y: 20, z: 5 },
    'Lumbar Multifidus': { x: 5, y: 30, z: -28 },

    // Hips/Glutes
    'Gluteus Maximus (Glute Max)': { x: 15, y: 10, z: -30 },
    'Gluteus Medius (Glute Med)': { x: 25, y: 15, z: -25 },
    'Gluteus Minimus (Glute Min)': { x: 25, y: 15, z: -20 },
    'Piriformis': { x: 10, y: 10, z: -25 },
    'Tensor Fasciae Latae (TFL)': { x: 28, y: 15, z: 15 },
    'Obturator Internus (OI)': { x: 10, y: 5, z: -10 },
    'Adductors': { x: 10, y: 0, z: 5 },
    'Adductor Magnus': { x: 10, y: 0, z: 0 },
    'Adductor Longus': { x: 10, y: 5, z: 10 },
    'Pectineus': { x: 15, y: 10, z: 15 },
    'Pelvic Floor': { x: 0, y: 0, z: 0 },
    'Levator Ani': { x: 0, y: 0, z: 0 },
    'Sacroiliac Joint (SIJ)': { x: 8, y: 10, z: -28 },

    // Legs
    'Hamstrings': { x: 15, y: -20, z: -15 },
    'Rectus Femoris (RF)': { x: 15, y: -10, z: 20 },
    'Vastus Lateralis': { x: 20, y: -20, z: 15 },
    'Vastus Medialis (VMO)': { x: 10, y: -20, z: 15 },
    'Vastus Intermedius': { x: 15, y: -20, z: 10 },
    'Sartorius': { x: 18, y: 5, z: 18 },
    'Popliteus': { x: 15, y: -45, z: -10 },
    'Iliotibial (IT) Band': { x: 28, y: -10, z: 0 },

    // Lower Legs/Feet
    'Gastrocnemius': { x: 15, y: -60, z: -10 },
    'Soleus': { x: 15, y: -70, z: -10 },
    'Tibialis Anterior (TA)': { x: 15, y: -70, z: 10 },
    'Tibialis Posterior (TP)': { x: 15, y: -70, z: 0 },
    'Peroneals': { x: 20, y: -70, z: 0 },
    'Toe Flexors': { x: 15, y: -90, z: 0 },
    'Toe Extensors': { x: 15, y: -90, z: 10 },
    'Abductor Hallucis': { x: 12, y: -95, z: 0 },

    // Other Ligaments
    'Inguinal Ligament': { x: 15, y: 15, z: 20 },
    'Anterior Talofibular Ligament (ATFL)': { x: 20, y: -90, z: 5 }
};
