
import type { Relationship } from '../types';

export const rawMuscleData = `
Overworking / Inhibiting Structure	Relationship	Underworking / Inhibited Structure	Count	Post IDs
Quadratus Lumborum (QL)	Overworking / Inhibiting	Psoas	14	https://www.instagram.com/p/DN290oJ4v4c/, https://www.instagram.com/p/DNYEyA9x0Ys/, https://www.instagram.com/p/DL41IdPRyG-/, https://www.instagram.com/p/DKmSbDoRyd6/, https://www.instagram.com/p/DI1FaWQp3Sr/, https://www.instagram.com/p/DHqZ_xZRLuP/, https://www.instagram.com/p/DFnPVBQJkZ_/, https://www.instagram.com/p/DGYKAk5pIJ5/, https://www.instagram.com/p/DEzvR9iPKGn/, https://www.instagram.com/p/DE2UcR_vkey/, https://www.instagram.com/p/DCHXiPLPb7L/, https://www.instagram.com/p/DB6RgjQJ6iD/, https://www.instagram.com/p/DA0q_GlPZdY/, https://www.instagram.com/p/DAtzLgjpA-o/
Neck Extensors	Overworking / Inhibiting	Neck Flexors	8	https://www.instagram.com/p/DKmSbDoRyd6/, https://www.instagram.com/p/DH55MHUp9ts/, https://www.instagram.com/p/DG0bnnFJdBo/, https://www.instagram.com/p/DByryopv6kU/, https://www.instagram.com/p/DBBfYZ1v9pr/, https://www.instagram.com/p/DA-_cxHPftE/, https://www.instagram.com/p/D9l-3mbv6kY/, https://www.instagram.com/p/DAtzLgjpA-o/
Upper Trapezius (UT)	Overworking / Inhibiting	Latissimus Dorsi (Lats)	7	https://www.instagram.com/p/DMxdQXnxJgv/, https://www.instagram.com/p/DLul8ZjRxgb/, https://www.instagram.com/p/DJ_2x2mxNrE/, https://www.instagram.com/p/DHi0s_gJ2ZL/, https://www.instagram.com/p/DHf3xcHpQIH/, https://www.instagram.com/p/DDHfK_Ep1xn/, https://www.instagram.com/p/DA8aOEcvuBb/
Pectoralis Minor (Pec Minor)	Overworking / Inhibiting	Latissimus Dorsi (Lats)	6	https://www.instagram.com/p/DMxdQXnxJgv/, https://www.instagram.com/p/DJ_2x2mxNrE/, https://www.instagram.com/p/DCt4JTYPr49/, https://www.instagram.com/p/DCt34qxP4pt/, https://www.instagram.com/p/DBGs4F4v6jE/, https://www.instagram.com/p/DA8aOEcvuBb/
Hamstrings	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	5	https://www.instagram.com/p/DNIoxZ-RoiM/, https://www.instagram.com/p/DKemq-lRmI3/, https://www.instagram.com/p/DGA2K8mJxl_/, https://www.instagram.com/p/DD7HXnDJd1P/, https://www.instagram.com/p/DAtzpA5v1z0/
Piriformis	Overworking / Inhibiting	Psoas	5	https://www.instagram.com/p/DNfsWZWRrzf/, https://www.instagram.com/p/DFDJf-ppzBK/, https://www.instagram.com/p/DCZoGzWJJzT/, https://www.instagram.com/p/DBOW9TFPLo2/, https://www.instagram.com/p/DA3PW8BPWyb/
Quadratus Lumborum (QL)	Overworking / Inhibiting	Gluteus Medius (Glute Med)	5	https://www.instagram.com/p/DMxqugDsAf7/, https://www.instagram.com/p/DHbFaLXsGnk/, https://www.instagram.com/p/DGGFJFdpk7H/, https://www.instagram.com/p/DCRij52S2ni/, https://www.instagram.com/p/DA8aOEcvuBb/
Gluteus Maximus (Glute Max)	Overworking / Inhibiting	Psoas	4	https://www.instagram.com/p/DGS7Albpq0G/, https://www.instagram.com/p/DGqIRW3JiJo/, https://www.instagram.com/p/DEIKbeuP0_l/, https://www.instagram.com/p/DD7HXnDJd1P/
Obturator Internus (OI)	Overworking / Inhibiting	Psoas	4	https://www.instagram.com/p/DMXq-jCR8bA/, https://www.instagram.com/p/DCZTeRovI7C/, https://www.instagram.com/p/DFVIbniJ1Cz/, https://www.instagram.com/p/DAtzN57vY2y/
Pectoralis Minor (Pec Minor)	Overworking / Inhibiting	Serratus Anterior (SA)	4	https://www.instagram.com/p/DAvn-GAv5xp/, https://www.instagram.com/p/DDwvl2bp1rp/, https://www.instagram.com/p/DCt4JTYPr49/, https://www.instagram.com/p/DA53TydvTT1/
Peroneals	Overworking / Inhibiting	Tensor Fasciae Latae (TFL)	4	https://www.instagram.com/p/DAqZjkqPGeg/, https://www.instagram.com/p/DEIKbeuP0_l/, https://www.instagram.com/p/DJEjC7PpCSJ/, https://www.instagram.com/p/DAtzh48vt_6/
Popliteus	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	4	https://www.instagram.com/p/DB1KjLJvtqh/, https://www.instagram.com/p/DCJ5oKzpVaK/, https://www.instagram.com/p/DCDT8y6vG-W/, https://www.instagram.com/p/DAtzcRDPW8z/
Quadratus Lumborum (QL)	Overworking / Inhibiting	Latissimus Dorsi (Lats)	4	https://www.instagram.com/p/DDZobxtp-Oh/, https://www.instagram.com/p/DCb7ymzPCyC/, https://www.instagram.com/p/DB1KjLJvtqh/, https://www.instagram.com/p/DA8aOEcvuBb/
Rhomboids	Overworking / Inhibiting	Serratus Anterior (SA)	4	https://www.instagram.com/p/DNxzCoN4va0/, https://www.instagram.com/p/DAn0DJ7PxS9/, https://www.instagram.com/p/DAnzhhQvy3k/, https://www.instagram.com/p/DA53TydvTT1/
Soleus	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	4	https://www.instagram.com/p/DLKhCOLRtLj/, https://www.instagram.com/p/DEIKbeuP0_l/, https://www.instagram.com/p/DA528z5vEB1/, https://www.instagram.com/p/DA8aOEcvuBb/
Suboccipitals (SO)	Overworking / Inhibiting	Latissimus Dorsi (Lats)	4	https://www.instagram.com/p/DG0bnnFJdBo/, https://www.instagram.com/p/DFsaGTDpobs/, https://www.instagram.com/p/DDHfK_Ep1xn/, https://www.instagram.com/p/DB6RgjQJ6iD/
Tensor Fasciae Latae (TFL)	Overworking / Inhibiting	Psoas	4	https://www.instagram.com/p/DN2-GKm4gV4/, https://www.instagram.com/p/DCCJb1svGUV/, https://www.instagram.com/p/DEhs3yCJc8r/, https://www.instagram.com/p/DA8aOEcvuBb/
Upper Trapezius (UT)	Overworking / Inhibiting	Lower Trapezius	4	https://www.instagram.com/p/DJ_2x2mxNrE/, https://www.instagram.com/p/DHi0s_gJ2ZL/, https://www.instagram.com/p/DF-drVOJ1I1/, https://www.instagram.com/p/DA8aOEcvuBb/
Diaphragm	Overworking / Inhibiting	Psoas	3	https://www.instagram.com/p/DGS6s4spKVL/, https://www.instagram.com/p/DFP4oxIp8wA/, https://www.instagram.com/p/DAlPZ9hvYrG/
Infraspinatus (IS)	Overworking / Inhibiting	Latissimus Dorsi (Lats)	3	https://www.instagram.com/p/DEfG0B4p9sx/, https://www.instagram.com/p/DBGs4F4v6jE/, https://www.instagram.com/p/DA3PW8BPWyb/
Infraspinatus (IS)	Overworking / Inhibiting	Subscapularis (SSC)	3	https://www.instagram.com/p/DB81QXJpkkS/, https://www.instagram.com/p/DA3PW8BPWyb/, https://www.instagram.com/p/DAtzcRDPW8z/
Masseter	Overworking / Inhibiting	Psoas	3	https://www.instagram.com/p/DMXq-jCR8bA/, https://www.instagram.com/p/DBgeSrlPkCc/, https://www.instagram.com/p/DA8aOEcvuBb/
Neck Extensors	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	3	https://www.instagram.com/p/DKcHMbUx_bu/, https://www.instagram.com/p/DHf3xcHpQIH/, https://www.instagram.com/p/DD7HXnDJd1P/
Peroneals	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	3	https://www.instagram.com/p/DNNvIxXxcUo/, https://www.instagram.com/p/DA0qFEmP2lN/, https://www.instagram.com/p/DAtzh48vt_6/
Psoas	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	3	https://www.instagram.com/p/DEIKbeuP0_l/, https://www.instagram.com/p/DD7HXnDJd1P/, https://www.instagram.com/p/DAtzN57vY2y/
Quadratus Lumborum (QL)	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	3	https://www.instagram.com/p/DMxqugDsAf7/, https://www.instagram.com/p/DA8aOEcvuBb/, https://www.instagram.com/p/DAtzN57vY2y/
Rectus Femoris (RF)	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	3	https://www.instagram.com/p/DNtE4-S4lrm/, https://www.instagram.com/p/DB6RgjQJ6iD/, https://www.instagram.com/p/DA8aOEcvuBb/
Splenius Capitis (SC)	Overworking / Inhibiting	Sternocleidomastoid (SCM)	3	https://www.instagram.com/p/DNS7U9BxNN2/, https://www.instagram.com/p/DCEnUBYJff8/, https://www.instagram.com/p/DCDT8y6vG-W/
Supraspinatus (SS)	Overworking / Inhibiting	Middle Deltoid	3	https://www.instagram.com/p/DMiCeR5x_F2/, https://www.instagram.com/p/DC9YZGaSqUB/, https://www.instagram.com/p/DA3PW8BPWyb/
Teres Minor	Overworking / Inhibiting	Latissimus Dorsi (Lats)	3	https://www.instagram.com/p/DL6k6iYuPH0/, https://www.instagram.com/p/DDcN_lpJZuM/, https://www.instagram.com/p/DAtzcRDPW8z/
Adductor Magnus	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	2	https://www.instagram.com/p/DMILwf7xrFj/, https://www.instagram.com/p/DF71WI1pHzJ/
Deltoids	Overworking / Inhibiting	Abdominals (Abs)	2	https://www.instagram.com/p/DN0YsTp4v8v/, https://www.instagram.com/p/DAtzcRDPW8z/
Diaphragm	Overworking / Inhibiting	Abdominals (Abs)	2	https://www.instagram.com/p/DNGDYdsxsYU/, https://www.instagram.com/p/DLhnzSDx2UN/
Diaphragm	Overworking / Inhibiting	Quadratus Lumborum (QL)	2	https://www.instagram.com/p/DCrZx1nPRe6/, https://www.instagram.com/p/DB6RgjQJ6iD/
Erector Spinae	Overworking / Inhibiting	Abdominals (Abs)	2	https://www.instagram.com/p/DKZsCNkxczc/, https://www.instagram.com/p/DDZobxtp-Oh/
External Oblique (EO)	Overworking / Inhibiting	Internal Oblique (IO)	2	https://www.instagram.com/p/DKrnGcdx4l3/, https://www.instagram.com/p/DJRbAMiRTXw/
Gluteus Maximus (Glute Max)	Overworking / Inhibiting	Rectus Femoris (RF)	2	https://www.instagram.com/p/DNtE4-S4lrm/, https://www.instagram.com/p/DCCJJ9PPD2P/
Gluteus Medius (Glute Med)	Overworking / Inhibiting	Psoas	2	https://www.instagram.com/p/DHlPq1rRUGH/, https://www.instagram.com/p/DA8aOEcvuBb/
Iliacus	Overworking / Inhibiting	Psoas	2	https://www.instagram.com/p/DI3yBsBJkOY/, https://www.instagram.com/p/DEzvR9iPKGn/
Inguinal Ligament	Overworking / Inhibiting	Psoas	2	https://www.instagram.com/p/DHVxsDVyYkq/, https://www.instagram.com/p/DAs7wHgvEM8/
Levator Scapulae (LS)	Overworking / Inhibiting	Lower Trapezius	2	https://www.instagram.com/p/DMu4CZoxL8l/, https://www.instagram.com/p/DECtumbp7C8/
Levator Scapulae (LS)	Overworking / Inhibiting	Rhomboids	2	https://www.instagram.com/p/DG5l7iOpTSg/, https://www.instagram.com/p/DHi0s_gJ2ZL/
Masseter	Overworking / Inhibiting	Latissimus Dorsi (Lats)	2	https://www.instagram.com/p/DMxdQXnxJgv/, https://www.instagram.com/p/DGhFAtyPhZN/
Masseter	Overworking / Inhibiting	Sternocleidomastoid (SCM)	2	https://www.instagram.com/p/DLZ-CYjRZgp/, https://www.instagram.com/p/DGhFAtyPhZN/
Neck Extensors	Overworking / Inhibiting	Latissimus Dorsi (Lats)	2	https://www.instagram.com/p/DG0bnnFJdBo/, https://www.instagram.com/p/DFsaGTDpobs/
Neck Flexors	Overworking / Inhibiting	Abdominals (Abs)	2	https://www.instagram.com/p/DNfsq63xhF2/, https://www.instagram.com/p/DJMWS0uJJ-6/
Obturator Internus (OI)	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	2	https://www.instagram.com/p/DN5gSCTEa-R/, https://www.instagram.com/p/DGVjFvQptGd/
Pectoralis Minor (Pec Minor)	Overworking / Inhibiting	Middle Trapezius	2	https://www.instagram.com/p/DKuKzo-xkWt/, https://www.instagram.com/p/DE-EHS9pIaQ/
Pectineus	Overworking / Inhibiting	Psoas	2	https://www.instagram.com/p/DLpP1CWxGXB/, https://www.instagram.com/p/DDKLminJdzn/
Piriformis	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	2	https://www.instagram.com/p/DJt2gUAxGZb/, https://www.instagram.com/p/DBWQdJBPN7F/
Popliteus	Overworking / Inhibiting	Rectus Femoris (RF)	2	https://www.instagram.com/p/DK_y-4yO0bP/, https://www.instagram.com/p/DB1KOo5vj0l/
Posterior Deltoid	Overworking / Inhibiting	Latissimus Dorsi (Lats)	2	https://www.instagram.com/p/DIbOFOCxatW/, https://www.instagram.com/p/DA3PW8BPWyb/
Suboccipitals (SO)	Overworking / Inhibiting	Longus Colli	2	https://www.instagram.com/p/DMK10npRjJE/, https://www.instagram.com/p/DJCB0SvpIPk/
Tensor Fasciae Latae (TFL)	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	2	https://www.instagram.com/p/DM0AAJIRsCV/, https://www.instagram.com/p/DBbWb1OvJ3J/
Teres Minor	Overworking / Inhibiting	Subscapularis (SSC)	2	https://www.instagram.com/p/DL6k6iYuPH0/, https://www.instagram.com/p/DDcN_lpJZuM/
Toe Flexors	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	2	https://www.instagram.com/p/DE43LAIJNaZ/, https://www.instagram.com/p/DBltgJ2PE8D/
Triceps	Overworking / Inhibiting	Latissimus Dorsi (Lats)	2	https://www.instagram.com/p/DDHfK_Ep1xn/, https://www.instagram.com/p/DA8aOEcvuBb/
Upper Trapezius (UT)	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	2	https://www.instagram.com/p/DCCJJ9PPD2P/, https://www.instagram.com/p/DA8aOEcvuBb/
Upper Trapezius (UT)	Overworking / Inhibiting	Middle Trapezius	2	https://www.instagram.com/p/DKKBozRxCqn/, https://www.instagram.com/p/DA8aOEcvuBb/
Vastus Lateralis	Overworking / Inhibiting	Vastus Medialis (VMO)	2	https://www.instagram.com/p/DNgU9MbP1NC/, https://www.instagram.com/p/DA8aOEcvuBb/
Abdominals (Abs)	Overworking / Inhibiting	Lumbar Multifidus	1	https://www.instagram.com/p/DDHfDXLpqBX/
Abductor Hallucis	Overworking / Inhibiting	Adductor Longus	1	https://www.instagram.com/p/DLkG13cx-Qa/
Adductor Longus	Overworking / Inhibiting	Rectus Femoris (RF)	1	https://www.instagram.com/p/DMpwdPhxHjx/
Adductor Magnus	Overworking / Inhibiting	Rectus Femoris (RF)	1	https://www.instagram.com/p/DFc3iFiJrwm/
Adductors	Overworking / Inhibiting	External Oblique (EO)	1	https://www.instagram.com/p/DJRbPohRZz4/
Anterior Deltoid	Overworking / Inhibiting	Latissimus Dorsi (Lats)	1	https://www.instagram.com/p/DIbNqe1xe18/
Anterior Deltoid	Overworking / Inhibiting	Subscapularis (SSC)	1	https://www.instagram.com/p/DBTtyrHvZ3F/
Anterior Talofibular Ligament (ATFL)	Overworking / Inhibiting	Tibialis Posterior (TP)	1	https://www.instagram.com/p/DFNckRwpcPa/
Biceps	Overworking / Inhibiting	Posterior Deltoid	1	https://www.instagram.com/p/DHwCyNBPNjP/
Coracobrachialis	Overworking / Inhibiting	Latissimus Dorsi (Lats)	1	https://www.instagram.com/p/DBGtLcVveMX/
Digastric	Overworking / Inhibiting	Sternocleidomastoid (SCM)	1	https://www.instagram.com/p/DMFwgSSR9uq/
Erector Spinae	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DEzvR9iPKGn/
Gastrocnemius	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DBYu0FIvI8f/
Gluteus Medius (Glute Med)	Overworking / Inhibiting	Quadratus Lumborum (QL)	1	https://www.instagram.com/p/DGGFJFdpk7H/
Gluteus Medius (Glute Med)	Overworking / Inhibiting	Tensor Fasciae Latae (TFL)	1	https://www.instagram.com/p/DE7fgOrpl-K/
Gluteus Minimus (Glute Min)	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DE7fOQdJe2E/
Hamstrings	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DAtzpA5v1z0/
Iliacus	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	1	https://www.instagram.com/p/DMILwf7xrFj/
Iliotibial (IT) Band	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	1	https://www.instagram.com/p/DNQT0CfR8Hq/
Iliotibial (IT) Band	Overworking / Inhibiting	Tensor Fasciae Latae (TFL)	1	https://www.instagram.com/p/DI_a3oZp-d2/
Infraspinatus (IS)	Overworking / Inhibiting	Serratus Anterior (SA)	1	https://www.instagram.com/p/DA3PW8BPWyb/
Levator Ani	Overworking / Inhibiting	Abdominals (Abs)	1	https://www.instagram.com/p/DN5gSCTEa-R/
Lumbar Multifidus	Overworking / Inhibiting	Cervical Multifidus	1	https://www.instagram.com/p/DCO7WtAJUmh/
Masseter	Overworking / Inhibiting	Abdominals (Abs)	1	https://www.instagram.com/p/DEm5pBAJj9i/
Medial Deltoid	Overworking / Inhibiting	Abdominals (Abs)	1	https://www.instagram.com/p/DN0YsTp4v8v/
Neck Extensors	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DMNaQOpRWLe/
Obturator Internus (OI)	Overworking / Inhibiting	Abdominals (Abs)	1	https://www.instagram.com/p/DN5gSCTEa-R/
Pectoralis Clavicular (Pec Clavicular)	Overworking / Inhibiting	Middle Trapezius	1	https://www.instagram.com/p/DNDeEAURKX6/
Pectoralis Major (Pec Major)	Overworking / Inhibiting	Middle Trapezius	1	https://www.instagram.com/p/DE-EHS9pIaQ/
Pectineus	Overworking / Inhibiting	Gluteus Medius (Glute Med)	1	https://www.instagram.com/p/DBL4aDYvlMu/
Pelvic Floor	Overworking / Inhibiting	Abdominals (Abs)	1	https://www.instagram.com/p/DJwLb2lRQYC/
Piriformis	Overworking / Inhibiting	Tensor Fasciae Latae (TFL)	1	https://www.instagram.com/p/DMklzFMRGaw/
Popliteus	Overworking / Inhibiting	Hamstrings	1	https://www.instagram.com/p/DLYltMqPy0n/
Psoas	Overworking / Inhibiting	Internal Oblique (IO)	1	https://www.instagram.com/p/DLE98sjugip/
Rectus Abdominis (RA)	Overworking / Inhibiting	Quadratus Lumborum (QL)	1	https://www.instagram.com/p/DGS6ipaxZCb/
Rhomboids	Overworking / Inhibiting	Pectoralis Major (Pec Major)	1	https://www.instagram.com/p/DH55MHUp9ts/
Sacroiliac Joint (SIJ)	Overworking / Inhibiting	Abdominals (Abs)	1	https://www.instagram.com/p/DHqat3RRDQp/
Sacroiliac Joint (SIJ)	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	1	https://www.instagram.com/p/DGN7Uv7p8Ih/
Sacroiliac Joint (SIJ)	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DNniVoARLdO/
Sartorius	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DBYuht3PYag/
Scalenes	Overworking / Inhibiting	Latissimus Dorsi (Lats)	1	https://www.instagram.com/p/DLul8ZjRxgb/
Scalenes	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DFP4oxIp8wA/
Serratus Anterior (SA)	Overworking / Inhibiting	External Oblique (EO)	1	https://www.instagram.com/p/DNxywVB4n9_/
Serratus Anterior (SA)	Overworking / Inhibiting	Rhomboids	1	https://www.instagram.com/p/DNxywVB4n9_/
Suboccipitals (SO)	Overworking / Inhibiting	Sternocleidomastoid (SCM)	1	https://www.instagram.com/p/DCEm0vapqLF/
Supraspinatus (SS)	Overworking / Inhibiting	Infraspinatus (IS)	1	https://www.instagram.com/p/DGxrLH_xa8d/
Teres Major (TM)	Overworking / Inhibiting	Latissimus Dorsi (Lats)	1	https://www.instagram.com/p/DHvmRZup9iD/
Teres Minor	Overworking / Inhibiting	Triceps	1	https://www.instagram.com/p/DHgNeT3JC4f/
Tibialis Anterior (TA)	Overworking / Inhibiting	Adductor Magnus	1	https://www.instagram.com/p/DGvO54-p-Ks/
Tibialis Anterior (TA)	Overworking / Inhibiting	Psoas	1	https://www.instagram.com/p/DKPUXdSRpdf/
Tibialis Posterior (TP)	Overworking / Inhibiting	Rectus Femoris (RF)	1	https://www.instagram.com/p/DH8hGu0JLG1/
Toe Extensors	Overworking / Inhibiting	Rectus Femoris (RF)	1	https://www.instagram.com/p/DE43LAIJNaZ/
Triceps	Overworking / Inhibiting	Biceps	1	https://www.instagram.com/p/DENLVgNJIi3/
Upper Trapezius (UT)	Overworking / Inhibiting	Pectoralis Major (Pec Major)	1	https://www.instagram.com/p/DG0bnnFJdBo/
Vastus Intermedius	Overworking / Inhibiting	Rectus Femoris (RF)	1	https://www.instagram.com/p/DE2T2Oqv2vX/
Vastus Lateralis	Overworking / Inhibiting	Gluteus Maximus (Glute Max)	1	https://www.instagram.com/p/DKPgUXCsHwc/
Gluteus Maximus (Glute Max)	Underworking	Pectoralis Major (Pec Major)	1	https://www.instagram.com/p/DDHfDXLpqBX/
Latissimus Dorsi (Lats)	Underworking	Pectoralis Minor (Pec Minor)	1	https://www.instagram.com/p/DMxdQXnxJgv/
Psoas	Underworking	Quadratus Lumborum (QL)	1	https://www.instagram.com/p/DNYEyA9x0Ys/
Serratus Anterior (SA)	Underworking	Pectoralis Minor (Pec Minor)	1	https://www.instagram.com/p/DAvn-GAv5xp/
Tensor Fasciae Latae (TFL)	Underworking	Peroneals	1	https://www.instagram.com/p/DAqZjkqPGeg/
`;

export function parseMuscleData(data: string): Relationship[] {
  const lines = data.trim().split('\n');
  const relationships: Relationship[] = [];
  
  // Skip header line
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split('\t');
    if (parts.length < 4) continue;

    let [col1, relationshipType, col3, countStr] = parts;
    
    let overworking = col1.trim();
    let underworking = col3.trim();
    
    // For "Underworking" relationships, the overworking muscle is in the third column.
    // We swap them to maintain a consistent "overworking -> underworking" direction.
    if (relationshipType.trim() === 'Underworking') {
        [overworking, underworking] = [underworking, overworking];
    }

    relationships.push({
      overworking: overworking,
      relationship: relationshipType.trim(),
      underworking: underworking,
      count: parseInt(countStr.trim(), 10) || 1,
    });
  }

  return relationships;
}
