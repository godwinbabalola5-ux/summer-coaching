-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: summer_coaching
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `assessment_answers`
--

DROP TABLE IF EXISTS `assessment_answers`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `assessment_answers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `attempt_id` int NOT NULL,
  `question_id` int NOT NULL,
  `selected_answer` enum('A','B','C','D') DEFAULT NULL,
  `is_correct` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `attempt_id` (`attempt_id`),
  KEY `question_id` (`question_id`),
  CONSTRAINT `assessment_answers_ibfk_1` FOREIGN KEY (`attempt_id`) REFERENCES `assessment_attempts` (`id`) ON DELETE CASCADE,
  CONSTRAINT `assessment_answers_ibfk_2` FOREIGN KEY (`question_id`) REFERENCES `assessment_questions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assessment_answers`
--

LOCK TABLES `assessment_answers` WRITE;
/*!40000 ALTER TABLE `assessment_answers` DISABLE KEYS */;
INSERT INTO `assessment_answers` VALUES (1,1,1,NULL,0),(2,1,2,NULL,0),(3,1,3,NULL,0),(4,1,4,NULL,0),(5,1,5,NULL,0),(6,1,6,NULL,0),(7,1,7,NULL,0),(8,1,8,NULL,0),(9,1,9,'C',1),(10,1,10,'B',1),(11,1,11,'B',0),(12,1,12,'B',1),(13,1,13,'C',1),(14,1,14,'B',0),(15,1,15,'C',0),(16,1,16,'B',1),(17,1,17,'C',0),(18,1,18,'D',0),(19,1,19,'A',0),(20,1,20,'B',1),(21,1,21,'C',1),(22,1,22,'C',1),(23,1,23,'A',0),(24,1,24,'A',0),(25,1,25,'B',1),(26,1,26,'B',1),(27,1,27,'A',0),(28,1,28,'B',1),(29,1,29,'A',0),(30,1,30,'B',0),(31,1,31,'B',1),(32,1,32,'B',0),(33,1,33,NULL,0),(34,1,34,NULL,0),(35,1,35,NULL,0),(36,1,36,NULL,0),(37,1,37,NULL,0),(38,1,38,NULL,0),(39,1,39,NULL,0),(40,1,40,NULL,0),(41,1,41,NULL,0),(42,1,42,NULL,0),(43,1,43,NULL,0),(44,1,44,NULL,0),(45,1,45,NULL,0),(46,1,46,NULL,0),(47,1,47,NULL,0),(48,1,48,NULL,0),(49,1,49,NULL,0),(50,1,50,NULL,0),(51,2,1,'C',1),(52,2,2,'B',1),(53,2,3,'C',1),(54,2,4,'C',1),(55,2,5,'A',0),(56,2,6,'D',0),(57,2,7,'B',1),(58,2,8,'C',1),(59,2,9,'C',1),(60,2,10,'B',1),(61,2,11,'C',1),(62,2,12,'B',1),(63,2,13,'C',1),(64,2,14,'B',0),(65,2,15,'A',0),(66,2,16,'C',0),(67,2,17,'B',1),(68,2,18,'C',1),(69,2,19,'A',0),(70,2,20,'B',1),(71,2,21,'B',0),(72,2,22,'C',1),(73,2,23,'D',1),(74,2,24,'A',0),(75,2,25,'B',1),(76,2,26,'B',1),(77,2,27,'B',1),(78,2,28,'B',1),(79,2,29,'C',1),(80,2,30,'A',0),(81,2,31,'A',0),(82,2,32,'B',0),(83,2,33,'A',0),(84,2,34,'B',0),(85,2,35,'A',1),(86,2,36,'B',1),(87,2,37,'C',1),(88,2,38,'B',0),(89,2,39,'B',1),(90,2,40,'A',0),(91,2,41,'C',1),(92,2,42,'A',1),(93,2,43,'C',1),(94,2,44,'A',0),(95,2,45,'D',0),(96,2,46,'C',0),(97,2,47,'A',1),(98,2,48,'C',1),(99,2,49,'C',0),(100,2,50,'D',0);
/*!40000 ALTER TABLE `assessment_answers` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `assessment_attempts`
--

DROP TABLE IF EXISTS `assessment_attempts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `assessment_attempts` (
  `id` int NOT NULL AUTO_INCREMENT,
  `assessment_id` int NOT NULL,
  `student_id` int NOT NULL,
  `started_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `submitted_at` timestamp NULL DEFAULT NULL,
  `score` int DEFAULT '0',
  `percentage` decimal(5,2) DEFAULT '0.00',
  `status` enum('in_progress','completed') DEFAULT 'in_progress',
  PRIMARY KEY (`id`),
  UNIQUE KEY `one_attempt_per_student` (`assessment_id`,`student_id`),
  KEY `student_id` (`student_id`),
  CONSTRAINT `assessment_attempts_ibfk_1` FOREIGN KEY (`assessment_id`) REFERENCES `assessments` (`id`) ON DELETE CASCADE,
  CONSTRAINT `assessment_attempts_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assessment_attempts`
--

LOCK TABLES `assessment_attempts` WRITE;
/*!40000 ALTER TABLE `assessment_attempts` DISABLE KEYS */;
INSERT INTO `assessment_attempts` VALUES (1,1,2,'2026-08-12 14:36:24','2026-08-12 14:38:42',12,24.00,'completed'),(2,1,1,'2026-08-12 15:12:14','2026-08-12 15:20:00',30,60.00,'completed');
/*!40000 ALTER TABLE `assessment_attempts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `assessment_questions`
--

DROP TABLE IF EXISTS `assessment_questions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `assessment_questions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `assessment_id` int NOT NULL,
  `question` text NOT NULL,
  `option_a` varchar(500) NOT NULL,
  `option_b` varchar(500) NOT NULL,
  `option_c` varchar(500) NOT NULL,
  `option_d` varchar(500) NOT NULL,
  `correct_answer` enum('A','B','C','D') NOT NULL,
  PRIMARY KEY (`id`),
  KEY `assessment_id` (`assessment_id`),
  CONSTRAINT `assessment_questions_ibfk_1` FOREIGN KEY (`assessment_id`) REFERENCES `assessments` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=51 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assessment_questions`
--

LOCK TABLES `assessment_questions` WRITE;
/*!40000 ALTER TABLE `assessment_questions` DISABLE KEYS */;
INSERT INTO `assessment_questions` VALUES (1,1,'What is the value of 1011? in decimal?','9','10','11','12','C'),(2,1,'Convert 15?? to binary.','1010?','1111?','1101?','1001?','B'),(3,1,'What is 25% of 200?','25','40','50','75','C'),(4,1,'Solve: 3x + 5 = 20.','3','4','5','6','C'),(5,1,'What is the HCF of 12 and 18?','3','6','9','12','B'),(6,1,'What is the LCM of 4 and 6?','8','10','12','24','C'),(7,1,'Simplify: 2x + 3x.','5','5x','6x','x?','B'),(8,1,'What is the square root of 144?','10','11','12','14','C'),(9,1,'If y = 2x + 3, find y when x = 4.','7','9','11','12','C'),(10,1,'What is the next number in the sequence 2, 4, 6, 8, ...?','9','10','12','14','B'),(11,1,'What is 3/4 expressed as a percentage?','25%','50%','75%','80%','C'),(12,1,'A triangle has angles 60° and 70°. What is the third angle?','40°','50°','60°','70°','B'),(13,1,'What is the basic structural unit of life?','Tissue','Organ','Cell','Organ system','C'),(14,1,'Which organelle is known as the powerhouse of the cell?','Nucleus','Ribosome','Mitochondrion','Golgi apparatus','C'),(15,1,'Which structure controls the activities of the cell?','Cell wall','Nucleus','Cytoplasm','Vacuole','B'),(16,1,'Which organelle is responsible for photosynthesis?','Mitochondrion','Chloroplast','Ribosome','Nucleus','B'),(17,1,'What is the movement of water molecules through a selectively permeable membrane called?','Diffusion','Osmosis','Active transport','Transpiration','B'),(18,1,'Which gas is required for photosynthesis?','Oxygen','Nitrogen','Carbon dioxide','Hydrogen','C'),(19,1,'Which organ pumps blood around the human body?','Lung','Kidney','Heart','Liver','C'),(20,1,'Which blood cells help fight infection?','Red blood cells','White blood cells','Platelets','Plasma cells','B'),(21,1,'Which organ is mainly responsible for filtering the blood?','Heart','Lung','Kidney','Stomach','C'),(22,1,'What is the process by which green plants manufacture food?','Respiration','Digestion','Photosynthesis','Excretion','C'),(23,1,'Which part of a plant absorbs water from the soil?','Leaf','Stem','Flower','Root','D'),(24,1,'Which gas is released during photosynthesis?','Carbon dioxide','Oxygen','Nitrogen','Hydrogen','B'),(25,1,'What is the SI unit of length?','Centimetre','Metre','Kilometre','Millimetre','B'),(26,1,'What is the SI unit of mass?','Gram','Kilogram','Pound','Tonne','B'),(27,1,'Which instrument is used to measure temperature?','Barometer','Thermometer','Ammeter','Voltmeter','B'),(28,1,'What is the formula for speed?','Distance × time','Distance ÷ time','Time ÷ distance','Distance + time','B'),(29,1,'What force pulls objects toward the Earth?','Friction','Magnetism','Gravity','Tension','C'),(30,1,'What is the SI unit of force?','Joule','Watt','Newton','Pascal','C'),(31,1,'Which device measures electric current?','Voltmeter','Ammeter','Thermometer','Barometer','B'),(32,1,'What happens to the speed of a freely falling object?','It decreases','It remains constant','It increases','It becomes zero','C'),(33,1,'Which form of energy is stored in a raised object?','Kinetic energy','Chemical energy','Potential energy','Sound energy','C'),(34,1,'What is the unit of electrical resistance?','Volt','Ampere','Ohm','Watt','C'),(35,1,'Which type of wave requires a medium to travel?','Mechanical wave','Light wave','Radio wave','Electromagnetic wave','A'),(36,1,'What is the approximate acceleration due to gravity on Earth?','5.8 m/s²','9.8 m/s²','15 m/s²','20 m/s²','B'),(37,1,'Matter is anything that has mass and what?','Colour','Shape','Occupies space','Temperature','C'),(38,1,'Which state of matter has a definite shape and definite volume?','Liquid','Gas','Solid','Plasma','C'),(39,1,'What is the smallest unit of an element that retains its chemical properties?','Molecule','Atom','Cell','Compound','B'),(40,1,'Which particle has a positive charge?','Electron','Neutron','Proton','Photon','C'),(41,1,'Which particle has no electrical charge?','Electron','Proton','Neutron','Ion','C'),(42,1,'What is the chemical symbol for oxygen?','O','Ox','Og','On','A'),(43,1,'What is the chemical symbol for sodium?','S','So','Na','Sd','C'),(44,1,'Which substance has a pH below 7?','Base','Acid','Salt','Water','B'),(45,1,'Which gas is most abundant in the Earth?s atmosphere?','Oxygen','Carbon dioxide','Nitrogen','Hydrogen','C'),(46,1,'What is formed when two or more elements chemically combine?','Mixture','Compound','Solution','Suspension','B'),(47,1,'Which method can be used to separate sand from water?','Filtration','Distillation','Chromatography','Sublimation','A'),(48,1,'What is the SI unit for amount of substance?','Gram','Kilogram','Mole','Litre','C'),(49,1,'Which gas supports combustion?','Nitrogen','Oxygen','Carbon dioxide','Hydrogen','B'),(50,1,'What type of bond involves the transfer of electrons?','Covalent bond','Ionic bond','Metallic bond','Hydrogen bond','B');
/*!40000 ALTER TABLE `assessment_questions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `assessments`
--

DROP TABLE IF EXISTS `assessments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `assessments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(200) NOT NULL,
  `week_number` int NOT NULL,
  `duration_minutes` int NOT NULL DEFAULT '15',
  `total_questions` int NOT NULL DEFAULT '50',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `assessments`
--

LOCK TABLES `assessments` WRITE;
/*!40000 ALTER TABLE `assessments` DISABLE KEYS */;
INSERT INTO `assessments` VALUES (1,'Week 1 Weekly Assessment',1,15,50,'2026-08-12 13:58:57');
/*!40000 ALTER TABLE `assessments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `course_outlines`
--

DROP TABLE IF EXISTS `course_outlines`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `course_outlines` (
  `id` int NOT NULL AUTO_INCREMENT,
  `subject_id` int NOT NULL,
  `title` varchar(200) NOT NULL,
  `description` text,
  `outline_order` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `subject_id` (`subject_id`),
  CONSTRAINT `course_outlines_ibfk_1` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=73 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `course_outlines`
--

LOCK TABLES `course_outlines` WRITE;
/*!40000 ALTER TABLE `course_outlines` DISABLE KEYS */;
INSERT INTO `course_outlines` VALUES (1,1,'Number Bases','Introduction to number bases, conversion between bases, and arithmetic operations in different bases.',1,'2026-08-07 09:08:20'),(2,1,'Fractions, Decimals and Percentages','Operations involving fractions, decimals, percentages, ratios and their applications.',2,'2026-08-07 09:08:20'),(3,1,'Algebraic Expressions','Simplification, expansion, factorization and evaluation of algebraic expressions.',3,'2026-08-07 09:08:20'),(4,1,'Linear Equations','Solving linear equations and applying them to mathematical problems.',4,'2026-08-07 09:08:20'),(5,1,'Quadratic Equations','Methods of solving quadratic equations and applications.',5,'2026-08-07 09:08:20'),(6,1,'Indices','Laws of indices and their applications.',6,'2026-08-07 09:08:20'),(7,1,'Logarithms','Laws of logarithms, calculations and applications.',7,'2026-08-07 09:08:20'),(8,1,'Sets','Types of sets, set operations, Venn diagrams and applications.',8,'2026-08-07 09:08:20'),(9,1,'Functions','Concepts of functions, notation, domain, range and applications.',9,'2026-08-07 09:08:20'),(10,1,'Sequences and Series','Arithmetic and geometric sequences and series.',10,'2026-08-07 09:08:20'),(11,1,'Trigonometry','Trigonometric ratios, identities, equations and applications.',11,'2026-08-07 09:08:20'),(12,1,'Statistics','Data collection, presentation, averages, dispersion and interpretation.',12,'2026-08-07 09:08:21'),(13,2,'Cell Structure and Organisation','Structure and functions of cell components and levels of organisation.',1,'2026-08-07 09:14:44'),(14,2,'Cell Division','Mitosis, meiosis and their significance.',2,'2026-08-07 09:14:44'),(15,2,'Nutrition','Modes of nutrition, nutrients, digestion and absorption.',3,'2026-08-07 09:14:44'),(16,2,'Transport System','Transport of materials in plants and animals.',4,'2026-08-07 09:14:44'),(17,2,'Respiration','Aerobic and anaerobic respiration and energy release.',5,'2026-08-07 09:14:44'),(18,2,'Excretion','Excretion in plants and animals and the organs involved.',6,'2026-08-07 09:14:44'),(19,2,'Coordination and Control','Nervous coordination, hormones and sense organs.',7,'2026-08-07 09:14:44'),(20,2,'Reproduction','Reproductive systems, fertilisation and reproductive processes.',8,'2026-08-07 09:14:44'),(21,2,'Genetics and Heredity','Basic principles of heredity, variation and inheritance.',9,'2026-08-07 09:14:44'),(22,2,'Ecology','Ecosystems, food chains, populations and environmental relationships.',10,'2026-08-07 09:14:44'),(23,2,'Evolution and Adaptation','Adaptation, natural selection and evolutionary concepts.',11,'2026-08-07 09:14:44'),(24,2,'Health and Disease','Common diseases, prevention, immunity and healthy living.',12,'2026-08-07 09:14:44'),(25,3,'Measurement and Units','Physical quantities, SI units, dimensions and measurement.',1,'2026-08-07 09:15:16'),(26,3,'Motion','Distance, displacement, speed, velocity and acceleration.',2,'2026-08-07 09:15:16'),(27,3,'Forces','Types of forces, Newton?s laws and applications.',3,'2026-08-07 09:15:16'),(28,3,'Work, Energy and Power','Work done, energy transformations, power and efficiency.',4,'2026-08-07 09:15:16'),(29,3,'Momentum','Momentum, impulse and conservation of momentum.',5,'2026-08-07 09:15:16'),(30,3,'Simple Machines','Levers, pulleys, mechanical advantage and efficiency.',6,'2026-08-07 09:15:16'),(31,3,'Heat and Temperature','Thermal energy, temperature scales and heat transfer.',7,'2026-08-07 09:15:16'),(32,3,'Waves','Wave properties, types of waves, sound and applications.',8,'2026-08-07 09:15:16'),(33,3,'Light and Optics','Reflection, refraction, lenses, mirrors and optical instruments.',9,'2026-08-07 09:15:16'),(34,3,'Electricity','Current, voltage, resistance, circuits and electrical power.',10,'2026-08-07 09:15:16'),(35,3,'Magnetism','Magnetic fields, electromagnetism and applications.',11,'2026-08-07 09:15:16'),(36,3,'Modern Physics','Atomic structure, radioactivity and basic nuclear physics.',12,'2026-08-07 09:15:17'),(37,4,'Matter and Measurement','States of matter, physical quantities and measurement.',1,'2026-08-07 09:15:34'),(38,4,'Atomic Structure','Atoms, subatomic particles, isotopes and electronic configuration.',2,'2026-08-07 09:15:34'),(39,4,'Periodic Table','Periodic classification and trends in properties.',3,'2026-08-07 09:15:34'),(40,4,'Chemical Bonding','Ionic, covalent and metallic bonding.',4,'2026-08-07 09:15:34'),(41,4,'Mole Concept','Moles, molar mass, Avogadro constant and chemical calculations.',5,'2026-08-07 09:15:34'),(42,4,'Chemical Reactions','Types of reactions, equations and stoichiometric relationships.',6,'2026-08-07 09:15:34'),(43,4,'Acids, Bases and Salts','Properties, pH, indicators and preparation of salts.',7,'2026-08-07 09:15:34'),(44,4,'Solubility and Solutions','Solutions, solubility, concentration and related calculations.',8,'2026-08-07 09:15:34'),(45,4,'Organic Chemistry','Introduction to carbon compounds and major organic families.',9,'2026-08-07 09:15:35'),(46,4,'Hydrocarbons','Alkanes, alkenes, alkynes and their reactions.',10,'2026-08-07 09:15:35'),(47,4,'Electrochemistry','Electrolysis, electrodes and applications.',11,'2026-08-07 09:15:35'),(48,4,'Chemistry and the Environment','Air, water, pollution and environmental chemistry.',12,'2026-08-07 09:15:35');
/*!40000 ALTER TABLE `course_outlines` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `lesson_progress`
--

DROP TABLE IF EXISTS `lesson_progress`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `lesson_progress` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` int NOT NULL,
  `lesson_id` int NOT NULL,
  `completed` tinyint(1) DEFAULT '0',
  `completed_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_user_lesson` (`student_id`,`lesson_id`),
  KEY `lesson_id` (`lesson_id`),
  CONSTRAINT `fk_lesson_progress_student` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE,
  CONSTRAINT `lesson_progress_ibfk_2` FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lesson_progress`
--

LOCK TABLES `lesson_progress` WRITE;
/*!40000 ALTER TABLE `lesson_progress` DISABLE KEYS */;
INSERT INTO `lesson_progress` VALUES (7,2,1,1,'2026-08-16 23:22:05'),(8,2,3,1,'2026-08-16 23:23:51'),(9,2,5,1,'2026-08-16 23:24:04'),(10,2,6,1,'2026-08-16 23:24:20');
/*!40000 ALTER TABLE `lesson_progress` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `lessons`
--

DROP TABLE IF EXISTS `lessons`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `lessons` (
  `id` int NOT NULL AUTO_INCREMENT,
  `outline_id` int NOT NULL,
  `title` varchar(200) NOT NULL,
  `content` longtext NOT NULL,
  `notes` longtext,
  `diagram_url` varchar(500) DEFAULT NULL,
  `lesson_order` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `outline_id` (`outline_id`),
  CONSTRAINT `lessons_ibfk_1` FOREIGN KEY (`outline_id`) REFERENCES `course_outlines` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lessons`
--

LOCK TABLES `lessons` WRITE;
/*!40000 ALTER TABLE `lessons` DISABLE KEYS */;
INSERT INTO `lessons` VALUES (1,1,'Introduction to Number Bases','<h2>Number Bases</h2>\n<p>A number base is a system used to represent numbers using a specific set of digits.</p>\n\n<h3>Common Number Bases</h3>\n<ul>\n<li><strong>Base 2:</strong> Binary ? digits 0 and 1</li>\n<li><strong>Base 5:</strong> digits 0, 1, 2, 3 and 4</li>\n<li><strong>Base 8:</strong> Octal ? digits 0 to 7</li>\n<li><strong>Base 10:</strong> Decimal ? digits 0 to 9</li>\n<li><strong>Base 16:</strong> Hexadecimal ? digits 0 to 9 and A to F</li>\n</ul>\n\n<h3>Place Value</h3>\n<p>In base 10, the number 352 can be written as:</p>\n<p><strong>3 × 10² + 5 × 10¹ + 2 × 10?</strong></p>\n\n<p>Therefore:</p>\n<p>300 + 50 + 2 = 352</p>\n\n<h3>Converting Binary to Decimal</h3>\n<p>Consider the binary number 1011?.</p>\n\n<p>\n1 × 2³ + 0 × 2² + 1 × 2¹ + 1 × 2?\n</p>\n\n<p>\n= 8 + 0 + 2 + 1\n</p>\n\n<p><strong>= 11??</strong></p>\n\n<h3>Converting Decimal to Binary</h3>\n<p>To convert a decimal number to binary, repeatedly divide the number by 2 and record the remainders.</p>\n\n<p><strong>Example: Convert 13?? to binary.</strong></p>\n\n<p>\n13 ÷ 2 = 6 remainder 1<br>\n6 ÷ 2 = 3 remainder 0<br>\n3 ÷ 2 = 1 remainder 1<br>\n1 ÷ 2 = 0 remainder 1\n</p>\n\n<p>Reading the remainders from bottom to top:</p>\n\n<p><strong>13?? = 1101?</strong></p>\n\n<h3>Important</h3>\n<p>The small number written below a number indicates its base.</p>\n\n<p>\n1011? = binary<br>\n245? = octal<br>\n352?? = decimal\n</p>','<h3>Quick Revision Notes</h3>\n<ul>\n<li>Binary uses only 0 and 1.</li>\n<li>Decimal uses digits 0?9.</li>\n<li>Octal uses digits 0?7.</li>\n<li>The value of a digit depends on its position and the base.</li>\n<li>When converting binary to decimal, multiply each digit by a power of 2.</li>\n<li>When converting decimal to binary, repeatedly divide by 2 and read the remainders from bottom to top.</li>\n</ul>\n\n<h3>JAMB Tip</h3>\n<p>Always pay attention to the base written as a subscript. A number such as 101 can have different values depending on its base.</p>',NULL,1,'2026-08-07 09:16:46'),(3,13,'Introduction to Cell Structure and Organisation','<h2>What Is a Cell?</h2>\n\n<p>\nA cell is the basic structural and functional unit of life.\nAll living organisms are made up of one or more cells.\n</p>\n\n<p>\nCells carry out important life processes such as nutrition,\nrespiration, growth, excretion and reproduction.\n</p>\n\n<h2>Cell Theory</h2>\n\n<p>\nThe cell theory explains the fundamental role of cells in\nliving organisms.\n</p>\n\n<ul>\n    <li>All living organisms are made up of one or more cells.</li>\n    <li>The cell is the basic unit of structure and function in living organisms.</li>\n    <li>All cells come from pre-existing cells.</li>\n</ul>\n\n<h2>Types of Cells</h2>\n\n<h3>Prokaryotic Cells</h3>\n\n<p>\nProkaryotic cells are simple cells that do not have a\nmembrane-bound nucleus. Bacteria are examples of organisms\nwith prokaryotic cells.\n</p>\n\n<h3>Eukaryotic Cells</h3>\n\n<p>\nEukaryotic cells have a well-defined nucleus surrounded by\na nuclear membrane. Plants, animals, fungi and many other\norganisms have eukaryotic cells.\n</p>\n\n<h2>Plant and Animal Cells</h2>\n\n<p>\nPlant and animal cells are both eukaryotic cells, but they\nhave some important differences.\n</p>\n\n<p>\nPlant cells usually have a cell wall, chloroplasts and a\nlarge permanent vacuole, while animal cells do not have\nthese structures.\n</p>\n\n<h2>Important Cell Organelles</h2>\n\n<ul>\n    <li><strong>Nucleus:</strong> Controls the activities of the cell and contains genetic material.</li>\n    <li><strong>Cell membrane:</strong> Controls substances entering and leaving the cell.</li>\n    <li><strong>Cytoplasm:</strong> Where many chemical reactions take place.</li>\n    <li><strong>Mitochondria:</strong> The site of aerobic respiration and energy release.</li>\n    <li><strong>Ribosomes:</strong> Responsible for protein synthesis.</li>\n    <li><strong>Chloroplast:</strong> Contains chlorophyll and is the site of photosynthesis in plants.</li>\n    <li><strong>Vacuole:</strong> Stores cell sap and helps maintain pressure in plant cells.</li>\n</ul>\n\n<h2>Summary</h2>\n\n<p>\nCells are the fundamental units of life. Understanding the\nstructure and function of cell organelles is important for\nstudying biology and is commonly tested in examinations such\nas JAMB.\n</p>','<h3>Quick Revision</h3>\n\n<ul>\n    <li>The cell is the basic unit of life.</li>\n    <li>Prokaryotic cells do not have a membrane-bound nucleus.</li>\n    <li>Eukaryotic cells have a membrane-bound nucleus.</li>\n    <li>The nucleus controls cell activities.</li>\n    <li>Mitochondria are involved in aerobic respiration.</li>\n    <li>Ribosomes are responsible for protein synthesis.</li>\n    <li>Chloroplasts are responsible for photosynthesis in plants.</li>\n</ul>','',1,'2026-08-10 09:12:25'),(5,25,'Introduction to Measurement and Units','<h2>Measurement and Units</h2>\n\n    <p>\n        Measurement is the process of comparing an unknown physical quantity\n        with an accepted standard quantity.\n    </p>\n\n    <h3>Physical Quantities</h3>\n\n    <p>\n        A physical quantity is a quantity that can be measured and expressed\n        using a number and a unit.\n    </p>\n\n    <p>\n        Examples include length, mass, time, temperature and electric current.\n    </p>\n\n    <h3>SI Units</h3>\n\n    <p>\n        The International System of Units (SI) provides standard units used\n        throughout science.\n    </p>\n\n    <ul>\n        <li>Length ? metre (m)</li>\n        <li>Mass ? kilogram (kg)</li>\n        <li>Time ? second (s)</li>\n        <li>Temperature ? kelvin (K)</li>\n        <li>Electric current ? ampere (A)</li>\n        <li>Amount of substance ? mole (mol)</li>\n        <li>Luminous intensity ? candela (cd)</li>\n    </ul>\n\n    <h3>Derived Quantities</h3>\n\n    <p>\n        Derived quantities are obtained by combining fundamental quantities.\n    </p>\n\n    <ul>\n        <li>Area ? square metre (m²)</li>\n        <li>Volume ? cubic metre (m³)</li>\n        <li>Speed ? metre per second (m/s)</li>\n        <li>Acceleration ? metre per second squared (m/s²)</li>\n        <li>Force ? newton (N)</li>\n        <li>Energy ? joule (J)</li>\n        <li>Power ? watt (W)</li>\n    </ul>\n\n    <h3>Measuring Instruments</h3>\n\n    <p>\n        Different physical quantities require different measuring instruments.\n    </p>\n\n    <ul>\n        <li>Length ? ruler or metre rule</li>\n        <li>Mass ? beam balance</li>\n        <li>Time ? stopwatch or clock</li>\n        <li>Temperature ? thermometer</li>\n        <li>Volume of liquid ? measuring cylinder</li>\n    </ul>\n\n    <h3>Accuracy and Precision</h3>\n\n    <p>\n        Accuracy describes how close a measurement is to the true value,\n        while precision describes how close repeated measurements are to\n        one another.\n    </p>\n\n    <h3>JAMB Tip</h3>\n\n    <p>\n        Always check the units in a Physics calculation before selecting\n        your answer. Converting quantities into compatible SI units can\n        prevent calculation errors.\n    </p>','Remember the seven SI base quantities and their units. Pay attention to unit conversions and derived quantities.',NULL,1,'2026-08-10 14:22:24'),(6,37,'Introduction to Matter and Measurement','<h2>What is Matter?</h2>\n\n    <p>\n        Matter is anything that has mass and occupies space.\n        Everything around us, including air, water, rocks and living\n        organisms, is made up of matter.\n    </p>\n\n    <h3>States of Matter</h3>\n\n    <p>\n        Matter commonly exists in three states: solid, liquid and gas.\n    </p>\n\n    <ul>\n        <li><strong>Solid:</strong> Has a definite shape and definite volume.</li>\n        <li><strong>Liquid:</strong> Has a definite volume but takes the shape of its container.</li>\n        <li><strong>Gas:</strong> Has neither a definite shape nor a definite volume.</li>\n    </ul>\n\n    <h3>Measurement in Chemistry</h3>\n\n    <p>\n        Measurement involves comparing a physical quantity with a standard\n        unit. Scientists use standard units so that measurements can be\n        understood and compared accurately.\n    </p>\n\n    <h3>Common SI Units</h3>\n\n    <ul>\n        <li><strong>Mass:</strong> kilogram (kg)</li>\n        <li><strong>Length:</strong> metre (m)</li>\n        <li><strong>Time:</strong> second (s)</li>\n        <li><strong>Temperature:</strong> kelvin (K)</li>\n        <li><strong>Amount of substance:</strong> mole (mol)</li>\n    </ul>\n\n    <h3>Importance of Measurement</h3>\n\n    <p>\n        Accurate measurement is important in chemistry because chemical\n        calculations depend on reliable values. Errors in measurement can\n        affect experimental results and conclusions.\n    </p>','<h3>JAMB Revision Points</h3>\n\n    <ul>\n        <li>Matter has mass and occupies space.</li>\n        <li>Solids have definite shape and volume.</li>\n        <li>Liquids have definite volume but no definite shape.</li>\n        <li>Gases have neither definite shape nor definite volume.</li>\n        <li>The SI unit of mass is kilogram.</li>\n        <li>The SI unit of amount of substance is mole.</li>\n    </ul>',NULL,1,'2026-08-10 15:06:23');
/*!40000 ALTER TABLE `lessons` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `student_progress`
--

DROP TABLE IF EXISTS `student_progress`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `student_progress` (
  `id` int NOT NULL AUTO_INCREMENT,
  `student_id` int NOT NULL,
  `lesson_id` int NOT NULL,
  `completed_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `completed` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_student_lesson` (`student_id`,`lesson_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `student_progress`
--

LOCK TABLES `student_progress` WRITE;
/*!40000 ALTER TABLE `student_progress` DISABLE KEYS */;
INSERT INTO `student_progress` VALUES (1,2,3,'2026-08-10 12:57:41',1),(2,1,3,'2026-08-10 13:28:01',0),(3,2,5,'2026-08-10 14:22:50',1),(4,2,1,'2026-08-16 22:19:25',1),(5,2,6,'2026-08-16 22:29:15',1);
/*!40000 ALTER TABLE `student_progress` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `students`
--

DROP TABLE IF EXISTS `students`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `students` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `students`
--

LOCK TABLES `students` WRITE;
/*!40000 ALTER TABLE `students` DISABLE KEYS */;
INSERT INTO `students` VALUES (1,'Glory Babalola','glory5@gmail.com','$2b$10$6Kqw3VwexR2EK16iJyVoZOQN3uRCdALBzfmsfnrckvLeIGZyo3FrS','2026-08-07 10:43:16'),(2,'glory jae','glory@gmail.com','$2b$10$aIs0qoKl4udT107jOZ.K4.3pkY4kXFvTlVyDw6UYU6ynwbiJYh482','2026-08-07 12:50:16');
/*!40000 ALTER TABLE `students` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subjects`
--

DROP TABLE IF EXISTS `subjects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subjects` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `description` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subjects`
--

LOCK TABLES `subjects` WRITE;
/*!40000 ALTER TABLE `subjects` DISABLE KEYS */;
INSERT INTO `subjects` VALUES (1,'Mathematics','Senior Secondary Mathematics and JAMB preparation','2026-08-07 09:07:16'),(2,'Biology','Senior Secondary Biology and JAMB preparation','2026-08-07 09:07:16'),(3,'Physics','Senior Secondary Physics and JAMB preparation','2026-08-07 09:07:16'),(4,'Chemistry','Senior Secondary Chemistry and JAMB preparation','2026-08-07 09:07:16');
/*!40000 ALTER TABLE `subjects` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('student','admin') DEFAULT 'student',
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `weekly_schedule`
--

DROP TABLE IF EXISTS `weekly_schedule`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `weekly_schedule` (
  `id` int NOT NULL AUTO_INCREMENT,
  `subject_id` int NOT NULL,
  `lesson_id` int DEFAULT NULL,
  `day_of_week` enum('Monday','Tuesday','Wednesday','Thursday','Friday') NOT NULL,
  `week_number` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `subject_id` (`subject_id`),
  KEY `lesson_id` (`lesson_id`),
  CONSTRAINT `weekly_schedule_ibfk_1` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`) ON DELETE CASCADE,
  CONSTRAINT `weekly_schedule_ibfk_2` FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `weekly_schedule`
--

LOCK TABLES `weekly_schedule` WRITE;
/*!40000 ALTER TABLE `weekly_schedule` DISABLE KEYS */;
INSERT INTO `weekly_schedule` VALUES (1,1,1,'Monday',1,'2026-08-16 21:40:16'),(2,2,3,'Tuesday',1,'2026-08-16 21:40:16'),(3,3,5,'Wednesday',1,'2026-08-16 21:40:16'),(4,4,6,'Thursday',1,'2026-08-16 21:40:16');
/*!40000 ALTER TABLE `weekly_schedule` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-08-17  0:53:38
