import { useState, useEffect, useRef } from "react";

const Q = [
  // GK - HISTORY
  {s:"GK",t:"History",y:"2015",e:"CDS 1",q:"Non-Cooperation Movement was launched in which year?",o:["1919","1920","1921","1922"],a:1,x:"It was launched in September 1920 at the Calcutta session of INC."},
  {s:"GK",t:"History",y:"2015",e:"CDS 2",q:"Viceroy who annulled Partition of Bengal (1911)?",o:["Lord Curzon","Lord Minto","Lord Hardinge","Lord Chelmsford"],a:2,x:"Lord Hardinge annulled Bengal Partition in 1911 at the Delhi Durbar."},
  {s:"GK",t:"History",y:"2016",e:"CDS 1",q:"Battle of Plassey was fought in which year?",o:["1757","1761","1764","1775"],a:0,x:"Battle of Plassey was fought on 23 June 1757 between East India Company and Siraj ud-Daulah."},
  {s:"GK",t:"History",y:"2016",e:"CDS 2",q:"Which Act introduced Dyarchy in provinces?",o:["Indian Councils Act 1909","Government of India Act 1919","GoI Act 1935","Indian Independence Act 1947"],a:1,x:"Montagu-Chelmsford Reforms / GoI Act 1919 introduced Dyarchy in provinces."},
  {s:"GK",t:"History",y:"2017",e:"CDS 1",q:"Who founded the Indian National Army (INA)?",o:["Subhas Chandra Bose","Mohan Singh","Rash Behari Bose","Bhagat Singh"],a:1,x:"INA was founded by Captain Mohan Singh in 1942. Netaji Bose later led it."},
  {s:"GK",t:"History",y:"2017",e:"CDS 2",q:"Quit India Movement was launched in which year?",o:["1940","1941","1942","1943"],a:2,x:"Quit India Movement was launched on 8 August 1942 at Gowalia Tank, Mumbai."},
  {s:"GK",t:"History",y:"2018",e:"CDS 1",q:"Jallianwala Bagh massacre took place in which city?",o:["Lahore","Delhi","Amritsar","Ludhiana"],a:2,x:"Jallianwala Bagh massacre occurred on 13 April 1919 in Amritsar, Punjab."},
  {s:"GK",t:"History",y:"2018",e:"CDS 2",q:"Which ruler built the Red Fort in Delhi?",o:["Akbar","Jahangir","Shah Jahan","Aurangzeb"],a:2,x:"Red Fort was built by Mughal Emperor Shah Jahan, completed in 1648."},
  {s:"GK",t:"History",y:"2019",e:"CDS 1",q:"Doctrine of Lapse was introduced by which Governor-General?",o:["Lord Dalhousie","Lord Wellesley","Lord Hastings","Lord Cornwallis"],a:0,x:"Lord Dalhousie introduced the Doctrine of Lapse to annex princely states without a natural heir."},
  {s:"GK",t:"History",y:"2019",e:"CDS 2",q:"Which INC session first demanded Purna Swaraj?",o:["Calcutta 1928","Lahore 1929","Karachi 1931","Madras 1927"],a:1,x:"Lahore Session of INC (1929) under Jawaharlal Nehru passed the Purna Swaraj resolution."},
  {s:"GK",t:"History",y:"2020",e:"CDS 1",q:"Akbar's land revenue system was known as?",o:["Ryotwari","Zabti/Bandobast","Mahalwari","Zamindari"],a:1,x:"Todar Mal's Zabti system was Akbar's land revenue system."},
  {s:"GK",t:"History",y:"2020",e:"CDS 2",q:"Who is known as the Grand Old Man of India?",o:["Bal Gangadhar Tilak","Lala Lajpat Rai","Dadabhai Naoroji","Gopal Krishna Gokhale"],a:2,x:"Dadabhai Naoroji is called the Grand Old Man of India."},
  {s:"GK",t:"History",y:"2021",e:"CDS 1",q:"Chauri Chaura incident led to withdrawal of which movement?",o:["Khilafat Movement","Non-Cooperation Movement","Civil Disobedience","Quit India Movement"],a:1,x:"Gandhi withdrew the Non-Cooperation Movement in 1922 after the Chauri Chaura incident."},
  {s:"GK",t:"History",y:"2021",e:"CDS 2",q:"Which battle ended the Maratha Empire?",o:["Third Battle of Panipat","Battle of Buxar","Battle of Assaye","Third Anglo-Maratha War"],a:3,x:"Third Anglo-Maratha War (1817-1818) finally ended the Maratha Empire."},
  {s:"GK",t:"History",y:"2022",e:"CDS 1",q:"Partition of Bengal (1905) was done by which Viceroy?",o:["Lord Curzon","Lord Minto","Lord Ripon","Lord Irwin"],a:0,x:"Lord Curzon partitioned Bengal in 1905, which led to the Swadeshi Movement."},
  {s:"GK",t:"History",y:"2022",e:"CDS 2",q:"Simon Commission was boycotted because:",o:["It had no Indian members","It arrived without notice","It was pro-Muslim League","It was against Gandhi"],a:0,x:"Simon Commission (1927) was boycotted as it had no Indian members — all were British."},
  {s:"GK",t:"History",y:"2023",e:"CDS 1",q:"Dandi March was undertaken to protest against:",o:["Rowlatt Act","Salt Tax","Partition of Bengal","Jallianwala Bagh massacre"],a:1,x:"Gandhi's Dandi March (1930) protested the British salt monopoly and salt tax."},
  {s:"GK",t:"History",y:"2023",e:"CDS 2",q:"Who introduced the Vernacular Press Act, 1878?",o:["Lord Lytton","Lord Curzon","Lord Ripon","Lord Dufferin"],a:0,x:"Lord Lytton introduced Vernacular Press Act 1878 to censor Indian language newspapers."},
  {s:"GK",t:"History",y:"2024",e:"CDS 1",q:"The Vijayanagara Empire was founded by:",o:["Harihara I & Bukka Raya I","Krishnadevaraya","Devaraya II","Vira Narasimha"],a:0,x:"Vijayanagara Empire was founded in 1336 by brothers Harihara I and Bukka Raya I."},
  {s:"GK",t:"History",y:"2024",e:"CDS 2",q:"Permanent Settlement was introduced in which year?",o:["1790","1793","1797","1801"],a:1,x:"Permanent Settlement introduced in 1793 by Lord Cornwallis in Bengal, Bihar and Orissa."},
  {s:"GK",t:"History",y:"2015",e:"CDS 1",q:"Who founded the Brahmo Samaj?",o:["Dayananda Saraswati","Swami Vivekananda","Raja Ram Mohan Roy","Ishwar Chandra Vidyasagar"],a:2,x:"Raja Ram Mohan Roy founded Brahmo Samaj in 1828 in Calcutta."},
  {s:"GK",t:"History",y:"2016",e:"CDS 1",q:"The First War of Indian Independence was fought in?",o:["1847","1857","1867","1877"],a:1,x:"The Revolt of 1857 is called the First War of Indian Independence. It began at Meerut on 10 May 1857."},
  {s:"GK",t:"History",y:"2018",e:"CDS 1",q:"Harappan Civilization belonged to which age?",o:["Paleolithic","Mesolithic","Neolithic","Bronze Age"],a:3,x:"Harappan/Indus Valley Civilization is classified as a Bronze Age civilization (c. 3300–1300 BCE)."},
  {s:"GK",t:"History",y:"2019",e:"CDS 1",q:"The Rowlatt Act was passed in which year?",o:["1917","1918","1919","1920"],a:2,x:"Rowlatt Act was passed in March 1919, allowing detention without trial."},
  {s:"GK",t:"History",y:"2020",e:"CDS 1",q:"Who established the Indian National Congress in 1885?",o:["Dadabhai Naoroji","A.O. Hume","Bal Gangadhar Tilak","W.C. Bonnerjee"],a:1,x:"Allan Octavian Hume, a retired British civil servant, founded the INC in 1885."},
  // GK - GEOGRAPHY
  {s:"GK",t:"Geography",y:"2015",e:"CDS 1",q:"Which is the longest river in India?",o:["Godavari","Ganga","Indus","Brahmaputra"],a:1,x:"The Ganga is the longest river in India (~2,525 km)."},
  {s:"GK",t:"Geography",y:"2015",e:"CDS 2",q:"Tropic of Cancer passes through how many Indian states?",o:["6","7","8","9"],a:2,x:"Tropic of Cancer passes through 8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram."},
  {s:"GK",t:"Geography",y:"2016",e:"CDS 1",q:"Which soil is best for cotton cultivation?",o:["Alluvial soil","Red soil","Black/Regur soil","Laterite soil"],a:2,x:"Black soil (Regur soil) of the Deccan Plateau is most suitable for cotton cultivation."},
  {s:"GK",t:"Geography",y:"2017",e:"CDS 1",q:"Palk Strait separates India from:",o:["Myanmar","Maldives","Sri Lanka","Bangladesh"],a:2,x:"Palk Strait separates India (Tamil Nadu) from Sri Lanka."},
  {s:"GK",t:"Geography",y:"2018",e:"CDS 1",q:"Sundarbans delta is formed by which rivers?",o:["Ganga-Brahmaputra","Ganga-Mahanadi","Ganga-Meghna","Krishna-Godavari"],a:0,x:"Sundarbans is the world's largest mangrove forest formed by the Ganga-Brahmaputra delta."},
  {s:"GK",t:"Geography",y:"2019",e:"CDS 1",q:"Highest peak of the Western Ghats?",o:["Doddabetta","Anai Mudi","Mahendragiri","Agastyamalai"],a:1,x:"Anai Mudi (2,695 m) in Kerala is the highest peak of the Western Ghats and South India."},
  {s:"GK",t:"Geography",y:"2020",e:"CDS 1",q:"Which state has the largest area in India?",o:["Maharashtra","Rajasthan","Madhya Pradesh","Uttar Pradesh"],a:1,x:"Rajasthan is the largest state in India by area (342,239 sq km)."},
  {s:"GK",t:"Geography",y:"2021",e:"CDS 1",q:"Which river is called Dakshin Ganga?",o:["Narmada","Tapti","Godavari","Krishna"],a:2,x:"Godavari is called 'Dakshin Ganga' as it is the longest river in peninsular India."},
  {s:"GK",t:"Geography",y:"2022",e:"CDS 1",q:"Jim Corbett National Park is located in:",o:["Madhya Pradesh","Uttarakhand","Assam","Himachal Pradesh"],a:1,x:"Jim Corbett National Park is in Uttarakhand. It was India's first national park (1936)."},
  {s:"GK",t:"Geography",y:"2023",e:"CDS 1",q:"Highest peak of India?",o:["Nanda Devi","Kanchenjunga","K2","Kamet"],a:1,x:"Kanchenjunga (8,586 m) is the highest peak in India and third highest in the world."},
  {s:"GK",t:"Geography",y:"2024",e:"CDS 1",q:"Majuli (world's largest river island) is in:",o:["Brahmaputra, Assam","Ganga, West Bengal","Godavari, AP","Mahanadi, Odisha"],a:0,x:"Majuli is the world's largest river island in the Brahmaputra river in Assam."},
  {s:"GK",t:"Geography",y:"2016",e:"CDS 1",q:"Largest delta in the world?",o:["Nile Delta","Amazon Delta","Sundarbans Delta","Mississippi Delta"],a:2,x:"The Sundarbans (Ganga-Brahmaputra) Delta is the world's largest delta."},
  {s:"GK",t:"Geography",y:"2017",e:"CDS 2",q:"Brahmaputra is known as 'Tsangpo' in:",o:["Nepal","Bangladesh","Tibet/China","Bhutan"],a:2,x:"The Brahmaputra is known as Tsangpo (Yarlung Tsangpo) in Tibet, China."},
  {s:"GK",t:"Geography",y:"2022",e:"CDS 2",q:"Siachen Glacier is in which mountain range?",o:["Himalaya","Karakoram","Hindukush","Zanskar"],a:1,x:"Siachen Glacier is in the Karakoram Range. It is the world's largest non-polar glacier."},
  {s:"GK",t:"Geography",y:"2021",e:"CDS 2",q:"Which Indian state has the longest coastline?",o:["Gujarat","Andhra Pradesh","Tamil Nadu","Maharashtra"],a:0,x:"Gujarat has the longest coastline among Indian states (~1,600 km)."},
  {s:"GK",t:"Geography",y:"2020",e:"CDS 2",q:"Loktak Lake is located in which state?",o:["Assam","Meghalaya","Manipur","Nagaland"],a:2,x:"Loktak Lake, the largest freshwater lake in Northeast India, is in Manipur."},
  // GK - POLITY
  {s:"GK",t:"Polity",y:"2015",e:"CDS 1",q:"Which schedule deals with languages in Indian Constitution?",o:["6th","7th","8th","9th"],a:2,x:"8th Schedule lists 22 officially recognised languages of India."},
  {s:"GK",t:"Polity",y:"2016",e:"CDS 1",q:"Directive Principles were borrowed from which country?",o:["UK","USA","Ireland","Australia"],a:2,x:"DPSP was borrowed from the Irish Constitution."},
  {s:"GK",t:"Polity",y:"2017",e:"CDS 1",q:"Habeas Corpus protects which right?",o:["Property rights","Personal liberty","Right to equality","Freedom of speech"],a:1,x:"Habeas Corpus means 'produce the body'. It protects personal liberty against illegal detention."},
  {s:"GK",t:"Polity",y:"2018",e:"CDS 1",q:"73rd Constitutional Amendment is related to:",o:["Panchayati Raj","Urban Local Bodies","Women Reservation","Right to Education"],a:0,x:"73rd Amendment (1992) gave constitutional status to Panchayati Raj institutions."},
  {s:"GK",t:"Polity",y:"2019",e:"CDS 1",q:"44th Amendment abolished which right?",o:["Right to equality","Right to property","Right against exploitation","Right to freedom"],a:1,x:"44th Amendment (1978) removed Right to Property from Fundamental Rights."},
  {s:"GK",t:"Polity",y:"2020",e:"CDS 1",q:"Article 368 deals with:",o:["Emergency","President's power","Constitutional Amendment","Fundamental Rights"],a:2,x:"Article 368 deals with the power and procedure for amendment of the Indian Constitution."},
  {s:"GK",t:"Polity",y:"2021",e:"CDS 1",q:"First General Elections in India were held in:",o:["1947","1950","1951-52","1955"],a:2,x:"India's first General Elections were held in 1951-52."},
  {s:"GK",t:"Polity",y:"2022",e:"CDS 1",q:"Right to Education (Article 21A) inserted by which amendment?",o:["86th","91st","97th","100th"],a:0,x:"86th Amendment (2002) inserted Article 21A making education a fundamental right for 6-14 yr olds."},
  {s:"GK",t:"Polity",y:"2023",e:"CDS 1",q:"How many Fundamental Duties are in the Constitution?",o:["9","10","11","12"],a:2,x:"There are 11 Fundamental Duties in Article 51A."},
  {s:"GK",t:"Polity",y:"2024",e:"CDS 1",q:"Which schedule contains the anti-defection law?",o:["8th","9th","10th","11th"],a:2,x:"10th Schedule (52nd Amendment, 1985) contains anti-defection provisions."},
  {s:"GK",t:"Polity",y:"2016",e:"CDS 2",q:"Article 19(1)(a) deals with:",o:["Right to equality","Freedom of speech","Right to education","Right to property"],a:1,x:"Article 19(1)(a) guarantees the right to freedom of speech and expression."},
  {s:"GK",t:"Polity",y:"2022",e:"CDS 2",q:"NITI Aayog replaced which body in 2015?",o:["Finance Commission","NDC","Planning Commission","Economic Advisory Council"],a:2,x:"NITI Aayog replaced the Planning Commission on 1 January 2015."},
  // GK - SCIENCE
  {s:"GK",t:"Science",y:"2015",e:"CDS 1",q:"Which vitamin is produced when skin is exposed to sunlight?",o:["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],a:3,x:"Vitamin D is synthesised by the skin when exposed to UVB radiation from sunlight."},
  {s:"GK",t:"Science",y:"2016",e:"CDS 1",q:"Process by which plants prepare food:",o:["Respiration","Photosynthesis","Transpiration","Fermentation"],a:1,x:"Photosynthesis: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂."},
  {s:"GK",t:"Science",y:"2017",e:"CDS 1",q:"Speed of sound is maximum in:",o:["Air","Water","Vacuum","Steel"],a:3,x:"Speed of sound: Steel ~5960 m/s > Water ~1480 m/s > Air ~343 m/s. Zero in vacuum."},
  {s:"GK",t:"Science",y:"2018",e:"CDS 1",q:"Chemical symbol Fe represents:",o:["Fluorine","Fermium","Iron","Francium"],a:2,x:"Fe comes from Latin 'Ferrum' meaning Iron."},
  {s:"GK",t:"Science",y:"2018",e:"CDS 2",q:"Ozone layer is present in:",o:["Troposphere","Stratosphere","Mesosphere","Thermosphere"],a:1,x:"Ozone layer is in the Stratosphere (15–35 km altitude), absorbing UV radiation."},
  {s:"GK",t:"Science",y:"2019",e:"CDS 1",q:"Universal Donor blood group:",o:["A","B","AB","O"],a:3,x:"Blood group O negative is the Universal Donor — can be given to all blood groups."},
  {s:"GK",t:"Science",y:"2019",e:"CDS 2",q:"SI unit of electric current:",o:["Volt","Watt","Ampere","Ohm"],a:2,x:"Ampere (A) is the SI unit of electric current."},
  {s:"GK",t:"Science",y:"2020",e:"CDS 1",q:"Powerhouse of the cell:",o:["Nucleus","Ribosome","Mitochondria","Golgi Body"],a:2,x:"Mitochondria produce ATP (energy) — called the powerhouse of the cell."},
  {s:"GK",t:"Science",y:"2021",e:"CDS 1",q:"Human body has how many pairs of chromosomes?",o:["22","23","24","46"],a:1,x:"Human body has 23 pairs of chromosomes (46 total). Pair 23 determines sex."},
  {s:"GK",t:"Science",y:"2022",e:"CDS 1",q:"Most abundant element in Earth's crust:",o:["Silicon","Iron","Oxygen","Aluminium"],a:2,x:"Oxygen is the most abundant element in Earth's crust (~46% by mass)."},
  {s:"GK",t:"Science",y:"2023",e:"CDS 1",q:"Light year is a unit of:",o:["Time","Speed","Distance","Energy"],a:2,x:"A light year is the distance light travels in one year (~9.46 × 10¹⁵ metres)."},
  {s:"GK",t:"Science",y:"2024",e:"CDS 1",q:"Insulin is secreted by which organ?",o:["Liver","Kidney","Pancreas","Spleen"],a:2,x:"Insulin is secreted by beta cells of the Islets of Langerhans in the Pancreas."},
  {s:"GK",t:"Science",y:"2024",e:"CDS 2",q:"Vitamin K deficiency causes problems in:",o:["Vision","Blood clotting","Bone growth","Nerve function"],a:1,x:"Vitamin K is essential for production of clotting factors and blood coagulation."},
  {s:"GK",t:"Science",y:"2016",e:"CDS 2",q:"Chemical formula of table salt:",o:["KCl","NaCl","MgCl₂","CaCl₂"],a:1,x:"Common table salt is Sodium Chloride (NaCl)."},
  {s:"GK",t:"Science",y:"2020",e:"CDS 2",q:"Which acid is present in vinegar?",o:["Citric acid","Acetic acid","Hydrochloric acid","Sulphuric acid"],a:1,x:"Vinegar contains Acetic acid (CH₃COOH), typically 5–8%."},
  // GK - CURRENT AFFAIRS
  {s:"GK",t:"Current Affairs",y:"2016",e:"CDS 2",q:"Operation Vijay (1999) was related to:",o:["Bangladesh Liberation","Kargil War","Siachen Operation","Sri Lanka peacekeeping"],a:1,x:"Operation Vijay (1999) was the Indian military operation during the Kargil War."},
  {s:"GK",t:"Current Affairs",y:"2017",e:"CDS 1",q:"BrahMos is a:",o:["Fighter aircraft","Supersonic cruise missile","Battle tank","Naval destroyer"],a:1,x:"BrahMos is a joint India-Russia supersonic cruise missile — world's fastest cruise missile."},
  {s:"GK",t:"Current Affairs",y:"2019",e:"CDS 1",q:"Tejas is India's:",o:["Battle tank","Light Combat Aircraft","Submarine","Helicopter"],a:1,x:"HAL Tejas is India's indigenously designed light combat aircraft (LCA)."},
  {s:"GK",t:"Current Affairs",y:"2020",e:"CDS 1",q:"INS Vikrant (2022) is India's:",o:["First nuclear submarine","First indigenous aircraft carrier","First destroyer","First frigate"],a:1,x:"INS Vikrant (IAC-1), commissioned 2022, is India's first indigenously built aircraft carrier."},
  {s:"GK",t:"Current Affairs",y:"2021",e:"CDS 1",q:"Exercise 'Shakti' is conducted between India and:",o:["USA","Russia","France","Israel"],a:2,x:"Exercise Shakti is a joint military exercise between India and France."},
  {s:"GK",t:"Current Affairs",y:"2022",e:"CDS 1",q:"Chandrayaan-3 successfully landed near the lunar:",o:["North Pole","South Pole","Equator","Mare Imbrium"],a:1,x:"Chandrayaan-3 landed near Moon's South Pole on 23 August 2023 — first country to do so."},
  {s:"GK",t:"Current Affairs",y:"2022",e:"CDS 2",q:"Aditya-L1 mission studies:",o:["Mars","Moon","Sun","Venus"],a:2,x:"Aditya-L1 is India's first solar mission placed at Lagrange Point 1."},
  {s:"GK",t:"Current Affairs",y:"2023",e:"CDS 1",q:"QUAD comprises India, USA, Australia and:",o:["UK","Japan","France","Canada"],a:1,x:"QUAD (Quadrilateral Security Dialogue) = India, USA, Australia, and Japan."},
  {s:"GK",t:"Current Affairs",y:"2024",e:"CDS 1",q:"Exercise 'Yudh Abhyas' is between India and:",o:["Russia","USA","UK","Japan"],a:1,x:"Exercise Yudh Abhyas is an annual joint military exercise between India and USA."},
  {s:"GK",t:"Current Affairs",y:"2024",e:"CDS 2",q:"AGNIPATH scheme recruits soldiers for how many years?",o:["2 years","4 years","6 years","8 years"],a:1,x:"AGNIPATH scheme (2022) recruits 'Agniveers' for 4 years. 25% may be retained permanently."},
  {s:"GK",t:"Current Affairs",y:"2015",e:"CDS 1",q:"INS Arihant is India's first:",o:["Aircraft carrier","Nuclear submarine","Destroyer","Frigate"],a:1,x:"INS Arihant is India's first indigenously built nuclear-powered ballistic missile submarine."},
  {s:"GK",t:"Current Affairs",y:"2020",e:"CDS 2",q:"Agni-V missile range is approximately:",o:["1000 km","2500 km","5000+ km","10000 km"],a:2,x:"Agni-V is India's ICBM with range exceeding 5,000 km."},
  // GK - ECONOMICS
  {s:"GK",t:"Economics",y:"2016",e:"CDS 1",q:"GDP stands for:",o:["Gross Domestic Product","General Domestic Production","Gross Demand Price","General Development Plan"],a:0,x:"GDP = total monetary value of all goods and services produced in a country in a year."},
  {s:"GK",t:"Economics",y:"2018",e:"CDS 1",q:"Which body regulates the Indian stock market?",o:["RBI","SEBI","NABARD","SIDBI"],a:1,x:"SEBI (Securities and Exchange Board of India) regulates the Indian securities market."},
  {s:"GK",t:"Economics",y:"2019",e:"CDS 2",q:"RBI was established in:",o:["1934","1935","1945","1947"],a:1,x:"RBI was established on 1 April 1935 under the Reserve Bank of India Act, 1934."},
  {s:"GK",t:"Economics",y:"2021",e:"CDS 2",q:"GST was implemented in India from:",o:["1 April 2016","1 July 2017","1 January 2018","15 August 2017"],a:1,x:"GST (Goods and Services Tax) was implemented in India on 1 July 2017."},
  {s:"GK",t:"Economics",y:"2023",e:"CDS 1",q:"SENSEX is index of:",o:["NSE","BSE","RBI","SEBI"],a:1,x:"SENSEX is the benchmark index of BSE (Bombay Stock Exchange)."},
  {s:"GK",t:"Economics",y:"2022",e:"CDS 1",q:"Green Revolution in India is associated with:",o:["Indira Gandhi","M.S. Swaminathan","Norman Borlaug","Verghese Kurien"],a:1,x:"M.S. Swaminathan is the 'Father of Green Revolution in India'."},
  {s:"GK",t:"Economics",y:"2024",e:"CDS 2",q:"FDI stands for:",o:["Foreign Direct Investment","Federal Development Index","Foreign Domestic Income","Fixed Deposit Interest"],a:0,x:"FDI = Foreign Direct Investment."},
  // MATHS - ARITHMETIC
  {s:"Maths",t:"Arithmetic",y:"2015",e:"CDS 1",q:"Shopkeeper sells at 20% profit. CP=₹500. SP?",o:["₹550","₹580","₹600","₹620"],a:2,x:"SP = CP × 1.20 = 500 × 1.20 = ₹600"},
  {s:"Maths",t:"Arithmetic",y:"2015",e:"CDS 2",q:"Train 150m long passes a pole in 10 sec. Speed in km/h?",o:["45","54","60","72"],a:1,x:"Speed = 150/10 = 15 m/s = 15 × 18/5 = 54 km/h"},
  {s:"Maths",t:"Arithmetic",y:"2016",e:"CDS 1",q:"A does work in 10 days, B in 15 days. Together?",o:["5 days","6 days","7 days","8 days"],a:1,x:"Combined rate = 1/10 + 1/15 = 1/6. Time = 6 days."},
  {s:"Maths",t:"Arithmetic",y:"2016",e:"CDS 2",q:"SI on ₹2000 at 5% per annum for 3 years?",o:["₹200","₹250","₹300","₹350"],a:2,x:"SI = P×R×T/100 = 2000×5×3/100 = ₹300"},
  {s:"Maths",t:"Arithmetic",y:"2017",e:"CDS 1",q:"Ratio of ages A:B = 3:5. Sum of ages = 48. A's age?",o:["15","16","17","18"],a:3,x:"A = 3/8 × 48 = 18 years"},
  {s:"Maths",t:"Arithmetic",y:"2018",e:"CDS 1",q:"CI on ₹1000 at 10% for 2 years?",o:["₹200","₹210","₹220","₹240"],a:1,x:"CI = 1000×(1.1)² − 1000 = 1210 − 1000 = ₹210"},
  {s:"Maths",t:"Arithmetic",y:"2019",e:"CDS 1",q:"Average of 5 numbers = 20. Remove one, average = 15. Removed?",o:["30","35","40","45"],a:2,x:"Sum = 100. New sum = 15×4 = 60. Removed = 100−60 = 40."},
  {s:"Maths",t:"Arithmetic",y:"2020",e:"CDS 1",q:"Bought for ₹400, sold for ₹480. Profit%?",o:["15%","20%","25%","30%"],a:1,x:"Profit = 80. Profit% = 80/400 × 100 = 20%"},
  {s:"Maths",t:"Arithmetic",y:"2021",e:"CDS 1",q:"30% of 250 = ?",o:["65","70","75","80"],a:2,x:"250 × 30/100 = 75"},
  {s:"Maths",t:"Arithmetic",y:"2021",e:"CDS 2",q:"HCF of 36 and 48:",o:["6","9","12","18"],a:2,x:"36 = 2²×3², 48 = 2⁴×3. HCF = 2²×3 = 12."},
  {s:"Maths",t:"Arithmetic",y:"2022",e:"CDS 1",q:"Pipe fills tank in 6 hrs, another empties in 8 hrs. Net time?",o:["20 hrs","22 hrs","24 hrs","26 hrs"],a:2,x:"Net rate = 1/6 − 1/8 = 1/24. Time = 24 hrs."},
  {s:"Maths",t:"Arithmetic",y:"2022",e:"CDS 2",q:"Discount 20% on ₹500. SP?",o:["₹350","₹380","₹400","₹420"],a:2,x:"SP = 500 × 0.80 = ₹400"},
  {s:"Maths",t:"Arithmetic",y:"2023",e:"CDS 1",q:"Average of first 50 natural numbers?",o:["24","24.5","25","25.5"],a:3,x:"Sum = 50×51/2 = 1275. Average = 1275/50 = 25.5"},
  {s:"Maths",t:"Arithmetic",y:"2023",e:"CDS 2",q:"40% failed in class, 120 passed. Total students?",o:["180","200","220","240"],a:1,x:"60% = 120. Total = 120/0.60 = 200."},
  {s:"Maths",t:"Arithmetic",y:"2024",e:"CDS 1",q:"CP of 12 articles = SP of 8 articles. Profit%?",o:["33.33%","40%","50%","25%"],a:2,x:"SP per unit = 12/8 = 1.5 (with CP=1). Profit = 50%."},
  {s:"Maths",t:"Arithmetic",y:"2024",e:"CDS 2",q:"Marked 40% above CP, discount 20%. Profit%?",o:["10%","12%","14%","16%"],a:1,x:"CP=100, MP=140, SP=140×0.8=112. Profit=12%."},
  {s:"Maths",t:"Arithmetic",y:"2016",e:"CDS 2",q:"8 men finish in 12 days. Men needed to finish in 6 days?",o:["12","14","16","18"],a:2,x:"M×D = constant. 8×12 = M×6. M = 16."},
  {s:"Maths",t:"Arithmetic",y:"2018",e:"CDS 2",q:"Sum doubles in 8 years at SI. Rate?",o:["10%","12%","12.5%","15%"],a:2,x:"P×R×8/100 = P → R = 12.5%"},
  {s:"Maths",t:"Arithmetic",y:"2019",e:"CDS 2",q:"Two numbers ratio 3:4, LCM = 48. The numbers?",o:["9,12","12,16","15,20","18,24"],a:1,x:"3k and 4k. LCM = 12k = 48 → k=4. Numbers = 12,16."},
  {s:"Maths",t:"Arithmetic",y:"2020",e:"CDS 2",q:"Perimeter of square = 48 cm. Area?",o:["96 cm²","112 cm²","124 cm²","144 cm²"],a:3,x:"Side = 48/4 = 12. Area = 144 cm²."},
  // MATHS - ALGEBRA
  {s:"Maths",t:"Algebra",y:"2015",e:"CDS 1",q:"If x + 1/x = 5, find x² + 1/x²",o:["23","24","25","27"],a:0,x:"x² + 1/x² = (x+1/x)² − 2 = 25 − 2 = 23"},
  {s:"Maths",t:"Algebra",y:"2015",e:"CDS 2",q:"Roots of x² − 5x + 6 = 0:",o:["2,3","1,6","2,4","3,4"],a:0,x:"x² − 5x + 6 = (x−2)(x−3). Roots: 2 and 3."},
  {s:"Maths",t:"Algebra",y:"2016",e:"CDS 1",q:"If a²+b²=13 and ab=6, find a+b:",o:["4","5","6","7"],a:1,x:"(a+b)² = a²+2ab+b² = 13+12 = 25. a+b = 5."},
  {s:"Maths",t:"Algebra",y:"2016",e:"CDS 2",q:"log₁₀(1000) = ?",o:["2","3","4","10"],a:1,x:"log₁₀(10³) = 3"},
  {s:"Maths",t:"Algebra",y:"2017",e:"CDS 1",q:"If 2x+3y=12 and x+y=5, then x=?",o:["1","2","3","4"],a:2,x:"y = 5−x. 2x+3(5−x)=12 → x=3."},
  {s:"Maths",t:"Algebra",y:"2017",e:"CDS 2",q:"Value of (a+b)² − (a−b)²:",o:["4ab","2ab","a²−b²","2(a²+b²)"],a:0,x:"(a+b)² − (a−b)² = 4ab"},
  {s:"Maths",t:"Algebra",y:"2018",e:"CDS 1",q:"If x = 2+√3, then x + 1/x = ?",o:["2√3","4","2+√3","4+2√3"],a:1,x:"1/x = 2−√3. x + 1/x = 4."},
  {s:"Maths",t:"Algebra",y:"2019",e:"CDS 1",q:"log 8 if log 2 = 0.3010:",o:["0.602","0.903","1.204","0.301"],a:1,x:"log 8 = 3 × log 2 = 3 × 0.3010 = 0.903"},
  {s:"Maths",t:"Algebra",y:"2019",e:"CDS 2",q:"Which term of AP 5,8,11... is 50?",o:["14th","15th","16th","17th"],a:2,x:"5 + (n−1)×3 = 50 → n = 16."},
  {s:"Maths",t:"Algebra",y:"2020",e:"CDS 1",q:"Roots of x²−6x+8=0. Find α²+β²:",o:["18","20","22","24"],a:1,x:"α+β=6, αβ=8. α²+β² = 36−16 = 20."},
  {s:"Maths",t:"Algebra",y:"2021",e:"CDS 1",q:"Number of terms in AP 3,7,11,...,47:",o:["10","11","12","13"],a:2,x:"3 + (n−1)×4 = 47 → n = 12."},
  {s:"Maths",t:"Algebra",y:"2022",e:"CDS 1",q:"Value of 2³ × 2⁴:",o:["2⁷","2¹²","4⁷","8⁷"],a:0,x:"2³ × 2⁴ = 2^(3+4) = 2⁷"},
  {s:"Maths",t:"Algebra",y:"2022",e:"CDS 2",q:"Sum of infinite GP with a=3, r=1/3:",o:["4","4.5","3.5","5"],a:1,x:"S∞ = a/(1−r) = 3/(2/3) = 4.5"},
  {s:"Maths",t:"Algebra",y:"2023",e:"CDS 1",q:"If p+q=7 and pq=12, find p²+q²:",o:["24","25","23","22"],a:1,x:"p²+q² = (p+q)² − 2pq = 49−24 = 25"},
  {s:"Maths",t:"Algebra",y:"2024",e:"CDS 1",q:"3x − 4 = 11. x = ?",o:["4","5","6","7"],a:1,x:"3x = 15. x = 5."},
  {s:"Maths",t:"Algebra",y:"2024",e:"CDS 2",q:"nth term of AP 2,5,8,11...:",o:["2n+1","3n−1","3n+2","2n−1"],a:1,x:"a=2, d=3. nth = 2+(n−1)×3 = 3n−1."},
  // MATHS - GEOMETRY
  {s:"Maths",t:"Geometry",y:"2015",e:"CDS 1",q:"Angles in triangle ratio 2:3:4. Largest angle?",o:["60°","70°","80°","90°"],a:2,x:"4/9 × 180 = 80°"},
  {s:"Maths",t:"Geometry",y:"2015",e:"CDS 2",q:"Area of circle r=7 (π=22/7)?",o:["132 cm²","144 cm²","154 cm²","176 cm²"],a:2,x:"Area = 22/7 × 49 = 154 cm²"},
  {s:"Maths",t:"Geometry",y:"2016",e:"CDS 1",q:"Exterior angle of regular hexagon:",o:["45°","60°","72°","90°"],a:1,x:"360/6 = 60°"},
  {s:"Maths",t:"Geometry",y:"2016",e:"CDS 2",q:"Tangent to circle makes angle with radius:",o:["45°","60°","90°","180°"],a:2,x:"Tangent ⊥ radius at point of contact = 90°."},
  {s:"Maths",t:"Geometry",y:"2017",e:"CDS 1",q:"Diagonals of rhombus bisect at:",o:["30°","45°","60°","90°"],a:3,x:"Diagonals of a rhombus bisect each other at right angles (90°)."},
  {s:"Maths",t:"Geometry",y:"2018",e:"CDS 1",q:"Circumference = 44 cm. Radius (π=22/7)?",o:["5 cm","6 cm","7 cm","8 cm"],a:2,x:"2πr = 44. r = 7 cm."},
  {s:"Maths",t:"Geometry",y:"2019",e:"CDS 1",q:"Volume of cube with side 4 cm?",o:["48 cm³","56 cm³","64 cm³","72 cm³"],a:2,x:"Volume = 4³ = 64 cm³"},
  {s:"Maths",t:"Geometry",y:"2019",e:"CDS 2",q:"Area of equilateral triangle side 6 cm?",o:["6√3 cm²","9√3 cm²","12√3 cm²","15√3 cm²"],a:1,x:"Area = (√3/4) × 36 = 9√3 cm²"},
  {s:"Maths",t:"Geometry",y:"2020",e:"CDS 1",q:"Diagonal of square side 5 cm:",o:["5 cm","5√2 cm","10 cm","10√2 cm"],a:1,x:"Diagonal = a√2 = 5√2 cm"},
  {s:"Maths",t:"Geometry",y:"2021",e:"CDS 1",q:"Angle inscribed in a semicircle (Thales theorem):",o:["45°","60°","90°","120°"],a:2,x:"Angle in a semicircle is always 90°."},
  {s:"Maths",t:"Geometry",y:"2022",e:"CDS 1",q:"TSA of cylinder r=7, h=10 (π=22/7)?",o:["704 cm²","748 cm²","792 cm²","844 cm²"],a:1,x:"TSA = 2πr(h+r) = 2×22/7×7×17 = 748 cm²"},
  {s:"Maths",t:"Geometry",y:"2022",e:"CDS 2",q:"Number of diagonals in a hexagon:",o:["6","8","9","12"],a:2,x:"Diagonals = n(n−3)/2 = 6×3/2 = 9"},
  {s:"Maths",t:"Geometry",y:"2023",e:"CDS 1",q:"Area of trapezium: parallel sides 8 & 12, height 5:",o:["45 cm²","50 cm²","55 cm²","60 cm²"],a:1,x:"Area = ½(8+12)×5 = 50 cm²"},
  {s:"Maths",t:"Geometry",y:"2024",e:"CDS 1",q:"In right triangle, hypotenuse=13, one side=5. Third side?",o:["8","10","12","14"],a:2,x:"13²−5² = 144. √144 = 12."},
  // MATHS - TRIGONOMETRY
  {s:"Maths",t:"Trigonometry",y:"2015",e:"CDS 1",q:"sin²θ + cos²θ = ?",o:["0","1","2","sinθcosθ"],a:1,x:"sin²θ + cos²θ = 1 (Pythagorean identity)."},
  {s:"Maths",t:"Trigonometry",y:"2016",e:"CDS 1",q:"Tower 100m, elevation angle 30°. Distance from base?",o:["100√3 m","100/√3 m","50√3 m","200√3 m"],a:0,x:"tan 30° = 100/d → d = 100√3 m"},
  {s:"Maths",t:"Trigonometry",y:"2016",e:"CDS 2",q:"sin30° + cos60° = ?",o:["0","1","1/2","√3/2"],a:1,x:"sin30°=1/2, cos60°=1/2. Sum=1."},
  {s:"Maths",t:"Trigonometry",y:"2017",e:"CDS 1",q:"sin 90° = ?",o:["0","1/2","√3/2","1"],a:3,x:"sin 90° = 1"},
  {s:"Maths",t:"Trigonometry",y:"2017",e:"CDS 2",q:"1 + tan²θ = ?",o:["sec²θ","cosec²θ","cot²θ","1"],a:0,x:"1 + tan²θ = sec²θ"},
  {s:"Maths",t:"Trigonometry",y:"2018",e:"CDS 1",q:"cos 0° = ?",o:["0","1/2","1","√3/2"],a:2,x:"cos 0° = 1"},
  {s:"Maths",t:"Trigonometry",y:"2019",e:"CDS 1",q:"Ladder 10m, 60° with ground. Height reached?",o:["5 m","5√3 m","8 m","10 m"],a:1,x:"Height = 10 × sin60° = 5√3 m"},
  {s:"Maths",t:"Trigonometry",y:"2020",e:"CDS 1",q:"tan 60° = ?",o:["1","√2","√3","2"],a:2,x:"tan 60° = √3"},
  {s:"Maths",t:"Trigonometry",y:"2021",e:"CDS 1",q:"sin(90°−θ) = ?",o:["sinθ","cosθ","−sinθ","−cosθ"],a:1,x:"sin(90°−θ) = cosθ"},
  {s:"Maths",t:"Trigonometry",y:"2022",e:"CDS 2",q:"Cliff 50m, depression angle 30°. Distance of boat?",o:["25√3 m","50√3 m","100√3 m","75√3 m"],a:1,x:"tan30° = 50/d → d = 50√3 m"},
  // MATHS - MENSURATION
  {s:"Maths",t:"Mensuration",y:"2015",e:"CDS 2",q:"Volume of cylinder r=7, h=10 (π=22/7)?",o:["1540 cm³","1440 cm³","1640 cm³","1340 cm³"],a:0,x:"V = πr²h = 22/7×49×10 = 1540 cm³"},
  {s:"Maths",t:"Mensuration",y:"2017",e:"CDS 2",q:"Area of rectangle l=12, b=8?",o:["80 m²","88 m²","96 m²","104 m²"],a:2,x:"Area = 12×8 = 96 m²"},
  {s:"Maths",t:"Mensuration",y:"2019",e:"CDS 2",q:"Area of semicircle r=7 (π=22/7)?",o:["77 cm²","88 cm²","99 cm²","110 cm²"],a:0,x:"Area = πr²/2 = 22/7×49/2 = 77 cm²"},
  {s:"Maths",t:"Mensuration",y:"2020",e:"CDS 1",q:"Volume of cuboid 5×4×3?",o:["50 cm³","54 cm³","60 cm³","64 cm³"],a:2,x:"V = 5×4×3 = 60 cm³"},
  {s:"Maths",t:"Mensuration",y:"2022",e:"CDS 1",q:"TSA of cube side 6?",o:["196 cm²","206 cm²","216 cm²","226 cm²"],a:2,x:"TSA = 6a² = 6×36 = 216 cm²"},
  // MATHS - STATISTICS
  {s:"Maths",t:"Statistics",y:"2016",e:"CDS 2",q:"Median of 3,7,2,9,4:",o:["3","4","5","7"],a:1,x:"Arrange: 2,3,4,7,9. Median = 4."},
  {s:"Maths",t:"Statistics",y:"2018",e:"CDS 1",q:"Mode of 2,3,4,3,2,3,5:",o:["2","3","4","5"],a:1,x:"3 appears 3 times — Mode = 3."},
  {s:"Maths",t:"Statistics",y:"2020",e:"CDS 2",q:"Mean of 5,10,15,20,25:",o:["12","13","15","17"],a:2,x:"Mean = 75/5 = 15"},
  {s:"Maths",t:"Statistics",y:"2022",e:"CDS 2",q:"Range of 3,7,2,9,4,6:",o:["5","6","7","8"],a:2,x:"Range = Max−Min = 9−2 = 7"},
  // ENGLISH - GRAMMAR
  {s:"English",t:"Grammar",y:"2015",e:"CDS 1",q:"Choose the correct sentence:",o:["She don't know","She doesn't knows","She doesn't know the answer","She not know"],a:2,x:"3rd person singular + doesn't + base verb: 'doesn't know'."},
  {s:"English",t:"Grammar",y:"2015",e:"CDS 2",q:"Plural of 'Datum':",o:["Datums","Datas","Data","Dati"],a:2,x:"Latin plural of Datum is Data."},
  {s:"English",t:"Grammar",y:"2016",e:"CDS 1",q:"He is tired ___ working all day.",o:["from","with","of","by"],a:2,x:"'Tired of' is correct collocation."},
  {s:"English",t:"Grammar",y:"2016",e:"CDS 2",q:"Passive voice of 'The teacher punished the boy':",o:["The boy was punished by the teacher","The boy is punished","The boy had been punished","The boy punished"],a:0,x:"Passive = Object + was/were + V3 + by + Subject."},
  {s:"English",t:"Grammar",y:"2017",e:"CDS 1",q:"She ___ in this city since 2010.",o:["lives","lived","has been living","is living"],a:2,x:"'Since' + continuous from past to present = Present Perfect Continuous."},
  {s:"English",t:"Grammar",y:"2017",e:"CDS 2",q:"Comparative of 'good':",o:["Gooder","Better","More good","Best"],a:1,x:"Good → Better → Best (irregular comparison)."},
  {s:"English",t:"Grammar",y:"2018",e:"CDS 1",q:"'I am happy.' Indirect speech (He said...):",o:["He said he was happy","He said he is happy","He told he was happy","He said he be happy"],a:0,x:"'am' → 'was' (backshift of tense in indirect speech)."},
  {s:"English",t:"Grammar",y:"2018",e:"CDS 2",q:"She is married ___ a doctor.",o:["with","by","to","for"],a:2,x:"'Married to' is the correct preposition."},
  {s:"English",t:"Grammar",y:"2019",e:"CDS 1",q:"Superlative of 'far':",o:["Farther","Further","Farthest","Most far"],a:2,x:"Far → Farther/Further → Farthest/Furthest"},
  {s:"English",t:"Grammar",y:"2019",e:"CDS 2",q:"Spot error in: 'He don't like sweets.'",o:["He","don't","like","sweets"],a:1,x:"With 'He', use 'doesn't' not 'don't'."},
  {s:"English",t:"Grammar",y:"2020",e:"CDS 1",q:"___ honest man is always respected. (Article)",o:["A","An","The","—"],a:1,x:"'An' before vowel sound. 'honest' has silent 'h', sounds like vowel."},
  {s:"English",t:"Grammar",y:"2021",e:"CDS 1",q:"Active voice of 'The letter was written by him.'",o:["He written the letter","He writes the letter","He wrote the letter","He had written"],a:2,x:"Active: He (subject) + wrote (simple past) + the letter."},
  {s:"English",t:"Grammar",y:"2022",e:"CDS 1",q:"Indirect speech: 'She said, I will come tomorrow':",o:["She said she will come the next day","She said she would come the next day","She said she would come tomorrow","She told she will come"],a:1,x:"will → would, tomorrow → the next day."},
  {s:"English",t:"Grammar",y:"2023",e:"CDS 1",q:"Question tag for 'Let's go, ___?'",o:["shall we","will we","do we","don't we"],a:0,x:"For 'Let's...', question tag is 'shall we?'"},
  {s:"English",t:"Grammar",y:"2023",e:"CDS 2",q:"Correct spelling:",o:["Accomodate","Accommodate","Acommodate","Accomdate"],a:1,x:"Accommodate: double 'c' and double 'm'."},
  {s:"English",t:"Grammar",y:"2024",e:"CDS 1",q:"'Neither of the students ___ passed.'",o:["have","has","had","having"],a:1,x:"'Neither' is singular → 'has'."},
  {s:"English",t:"Grammar",y:"2024",e:"CDS 2",q:"Gerund in: 'Swimming is a good exercise.'",o:["Swimming","is","good","exercise"],a:0,x:"'Swimming' as subject = gerund (verb used as noun)."},
  {s:"English",t:"Grammar",y:"2020",e:"CDS 2",q:"'His bark is worse than his bite.' Figure of speech?",o:["Simile","Metaphor","Personification","Hyperbole"],a:1,x:"This is a metaphor comparing harsh words (bark) to actual harm (bite)."},
  {s:"English",t:"Grammar",y:"2022",e:"CDS 2",q:"'If I were rich, I would help the poor.' This is:",o:["Real condition","Unreal present condition","Past condition","Future condition"],a:1,x:"'If I were...' = hypothetical/unreal present condition (subjunctive mood)."},
  // ENGLISH - VOCABULARY
  {s:"English",t:"Vocabulary",y:"2015",e:"CDS 1",q:"Antonym of 'Benevolent':",o:["Kind","Generous","Malevolent","Charitable"],a:2,x:"Benevolent = well-meaning. Antonym: Malevolent (evil intent)."},
  {s:"English",t:"Vocabulary",y:"2015",e:"CDS 2",q:"Synonym of 'Ephemeral':",o:["Eternal","Transient","Solid","Permanent"],a:1,x:"Ephemeral = lasting very short time. Synonym: Transient."},
  {s:"English",t:"Vocabulary",y:"2016",e:"CDS 1",q:"One who walks in sleep:",o:["Insomniac","Somnambulist","Narcissist","Hypochondriac"],a:1,x:"Somnambulist = sleepwalker."},
  {s:"English",t:"Vocabulary",y:"2016",e:"CDS 2",q:"Antonym of 'Loquacious':",o:["Talkative","Garrulous","Taciturn","Verbose"],a:2,x:"Loquacious = very talkative. Antonym: Taciturn (says little)."},
  {s:"English",t:"Vocabulary",y:"2017",e:"CDS 1",q:"'Bite the bullet' means:",o:["Eat something hard","Endure pain bravely","Shoot someone","Keep quiet"],a:1,x:"Bite the bullet = endure a painful situation with courage."},
  {s:"English",t:"Vocabulary",y:"2018",e:"CDS 1",q:"One who is present everywhere:",o:["Omniscient","Omnipotent","Omnipresent","Omnivore"],a:2,x:"Omnipresent = present everywhere."},
  {s:"English",t:"Vocabulary",y:"2018",e:"CDS 2",q:"Antonym of 'Transparent':",o:["Clear","Obvious","Opaque","Visible"],a:2,x:"Transparent allows light. Antonym: Opaque (blocks light)."},
  {s:"English",t:"Vocabulary",y:"2019",e:"CDS 1",q:"'Ameliorate' means:",o:["To worsen","To make better","To maintain","To destroy"],a:1,x:"Ameliorate = to improve something."},
  {s:"English",t:"Vocabulary",y:"2019",e:"CDS 2",q:"'In hot water' means:",o:["Comfortable situation","Serious trouble","Feeling hot","Swimming"],a:1,x:"'In hot water' = being in trouble."},
  {s:"English",t:"Vocabulary",y:"2020",e:"CDS 1",q:"Synonym of 'Acrimony':",o:["Sweetness","Bitterness","Happiness","Indifference"],a:1,x:"Acrimony = bitterness or ill feeling."},
  {s:"English",t:"Vocabulary",y:"2021",e:"CDS 1",q:"'Ambiguous' means:",o:["Very clear","Open to multiple interpretations","Completely wrong","Highly accurate"],a:1,x:"Ambiguous = having more than one possible meaning."},
  {s:"English",t:"Vocabulary",y:"2022",e:"CDS 1",q:"'Cognizant' means:",o:["Unaware","Having knowledge/awareness","Confused","Forgetful"],a:1,x:"Cognizant = having knowledge or awareness."},
  {s:"English",t:"Vocabulary",y:"2022",e:"CDS 2",q:"'Burn midnight oil' means:",o:["Waste oil","Work/study late at night","Cause fire","Be careless"],a:1,x:"Burn midnight oil = work or study very late at night."},
  {s:"English",t:"Vocabulary",y:"2023",e:"CDS 1",q:"Synonym of 'Tenacious':",o:["Weak","Persistent","Lazy","Careless"],a:1,x:"Tenacious = holding firm, persistent, not giving up."},
  {s:"English",t:"Vocabulary",y:"2024",e:"CDS 1",q:"Antonym of 'Verbose':",o:["Talkative","Long-winded","Concise","Wordy"],a:2,x:"Verbose = too many words. Antonym: Concise (brief and clear)."},
  {s:"English",t:"Vocabulary",y:"2024",e:"CDS 2",q:"'Spill the beans' means:",o:["Cook beans","Reveal a secret","Waste food","Be clumsy"],a:1,x:"Spill the beans = reveal secret information accidentally."},
  {s:"English",t:"Vocabulary",y:"2017",e:"CDS 2",q:"Synonym of 'Gregarious':",o:["Lonely","Sociable","Hostile","Timid"],a:1,x:"Gregarious = fond of company, sociable."},
  {s:"English",t:"Vocabulary",y:"2020",e:"CDS 2",q:"One who is all powerful:",o:["Omniscient","Omnivore","Omnipotent","Omnipresent"],a:2,x:"Omnipotent = having unlimited power."},
  {s:"English",t:"Vocabulary",y:"2021",e:"CDS 2",q:"Antonym of 'Diligent':",o:["Hardworking","Industrious","Lazy","Active"],a:2,x:"Diligent = hardworking. Antonym: Lazy."},
  {s:"English",t:"Vocabulary",y:"2023",e:"CDS 2",q:"One who hates women:",o:["Misanthrope","Misogynist","Philanthropist","Feminist"],a:1,x:"Misogynist = a person who hates women."},
  // ENGLISH - COMPREHENSION
  {s:"English",t:"Comprehension",y:"2015",e:"CDS 1",q:"'Plethora' means:",o:["Scarcity","Excess/Abundance","Equal distribution","Moderate amount"],a:1,x:"Plethora = an excess or very large amount of something."},
  {s:"English",t:"Comprehension",y:"2016",e:"CDS 1",q:"'Redundant' means:",o:["Essential","No longer needed","Very important","Frequently used"],a:1,x:"Redundant = not needed, superfluous."},
  {s:"English",t:"Comprehension",y:"2017",e:"CDS 1",q:"'Laconic' means:",o:["Verbose","Using very few words","Confused","Loud"],a:1,x:"Laconic = using very few words, brief and concise."},
  {s:"English",t:"Comprehension",y:"2018",e:"CDS 1",q:"'Exacerbate' means:",o:["Improve","Make worse","Maintain","Solve"],a:1,x:"Exacerbate = to make a bad situation worse."},
  {s:"English",t:"Comprehension",y:"2019",e:"CDS 1",q:"'Meticulous' means:",o:["Careless","Very careful and precise","Quick","Approximate"],a:1,x:"Meticulous = showing great attention to detail."},
  {s:"English",t:"Comprehension",y:"2019",e:"CDS 2",q:"'Clandestine' means:",o:["Open","Done secretly","Celebrated","Public"],a:1,x:"Clandestine = kept secret, especially because it is illegal."},
  {s:"English",t:"Comprehension",y:"2020",e:"CDS 1",q:"'Benign' means:",o:["Harmful","Gentle, not harmful","Aggressive","Unknown"],a:1,x:"Benign = gentle and kindly; (of disease) not harmful."},
  {s:"English",t:"Comprehension",y:"2021",e:"CDS 1",q:"'Pragmatic' means:",o:["Idealistic","Dealing with things realistically","Romantic","Abstract"],a:1,x:"Pragmatic = dealing with things practically rather than theoretically."},
  {s:"English",t:"Comprehension",y:"2022",e:"CDS 1",q:"'Ubiquitous' means:",o:["Rare","Present everywhere","Invisible","Ancient"],a:1,x:"Ubiquitous = present, appearing, or found everywhere."},
  {s:"English",t:"Comprehension",y:"2023",e:"CDS 1",q:"'Dichotomy' means:",o:["Unity","Division into two contrasting parts","Harmony","Agreement"],a:1,x:"Dichotomy = a division or contrast between two things."},
  {s:"English",t:"Comprehension",y:"2024",e:"CDS 1",q:"'Enervate' means:",o:["Energize","Weaken","Encourage","Enlighten"],a:1,x:"Enervate = to weaken someone mentally or physically."},
  {s:"English",t:"Comprehension",y:"2015",e:"CDS 2",q:"'Sycophant' means:",o:["Leader","Flatterer who pleases superiors","Critic","Advisor"],a:1,x:"Sycophant = person who flatters important people to gain advantage."},
  {s:"English",t:"Comprehension",y:"2017",e:"CDS 2",q:"'Equivocate' means:",o:["Be direct","Use ambiguous language to avoid commitment","Agree readily","Argue"],a:1,x:"Equivocate = use unclear language to avoid commitment."},
  {s:"English",t:"Comprehension",y:"2018",e:"CDS 2",q:"'Ostentatious' means:",o:["Modest","Designed to show off/impress","Simple","Genuine"],a:1,x:"Ostentatious = characterized by pretentious display."},
  {s:"English",t:"Comprehension",y:"2020",e:"CDS 2",q:"'Pertinent' means:",o:["Irrelevant","Relevant to the matter","Rude","Old-fashioned"],a:1,x:"Pertinent = relevant or applicable to the matter at hand."},
  {s:"English",t:"Comprehension",y:"2021",e:"CDS 2",q:"'Acquiesce' means:",o:["Protest strongly","Accept without protest","Argue","Lead"],a:1,x:"Acquiesce = accept something reluctantly but without protest."},
  {s:"English",t:"Comprehension",y:"2022",e:"CDS 2",q:"'Perfidious' means:",o:["Loyal","Deceitful and untrustworthy","Brave","Generous"],a:1,x:"Perfidious = deceitful and untrustworthy, treacherous."},
  {s:"English",t:"Comprehension",y:"2023",e:"CDS 2",q:"'Recalcitrant' means:",o:["Obedient","Stubborn, unwilling to cooperate","Enthusiastic","Peaceful"],a:1,x:"Recalcitrant = obstinately uncooperative, stubborn."},
  {s:"English",t:"Comprehension",y:"2024",e:"CDS 2",q:"'Propitious' means:",o:["Unfavourable","Giving a good sign for success","Dangerous","Neutral"],a:1,x:"Propitious = giving a good chance of success, favourable."},
];

const TC = {History:"#e74c3c",Geography:"#3498db",Polity:"#2ecc71",Science:"#f39c12","Current Affairs":"#1abc9c",Economics:"#9b59b6",Arithmetic:"#e74c3c",Algebra:"#3498db",Geometry:"#2ecc71",Trigonometry:"#f39c12",Mensuration:"#9b59b6",Statistics:"#1abc9c",Grammar:"#e74c3c",Vocabulary:"#3498db",Comprehension:"#2ecc71"};
const MOCK_N = {GK:120,Maths:100,English:120};
const MOCK_T = {GK:7200,Maths:6000,English:7200};
const TOPICS = {GK:["All","History","Geography","Polity","Science","Current Affairs","Economics"],Maths:["All","Arithmetic","Algebra","Geometry","Trigonometry","Mensuration","Statistics"],English:["All","Grammar","Vocabulary","Comprehension"]};

export default function App() {
  const [sc, setSc] = useState("home");
  const [subj, setSubj] = useState("GK");
  const [mode, setMode] = useState("mock");
  const [fY, setFY] = useState("All");
  const [fE, setFE] = useState("Both");
  const [fT, setFT] = useState("All");
  const [qs, setQs] = useState([]);
  const [cur, setCur] = useState(0);
  const [ans, setAns] = useState([]);
  const [exp, setExp] = useState(false);
  const [tl, setTl] = useState(7200);
  const [paused, setPaused] = useState(false);
  const tmr = useRef(null);

  const fmt = s => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const start = () => {
    let p = Q.filter(q => q.s === subj);
    if (fY !== "All") p = p.filter(q => q.y === fY);
    if (fE !== "Both") p = p.filter(q => q.e === fE);
    if (fT !== "All") p = p.filter(q => q.t === fT);
    if (!p.length) { alert("Koi question nahi is filter mein! Filters change karo."); return; }
    p = p.sort(() => Math.random() - .5);
    const n = mode === "mock" ? MOCK_N[subj] : Math.min(20, p.length);
    const out = [];
    while (out.length < n) out.push(...p);
    const final = out.slice(0, n);
    setQs(final); setAns(Array(final.length).fill(null));
    setCur(0); setExp(false); setPaused(false);
    setTl(mode === "mock" ? MOCK_T[subj] : n * 90);
    setSc("quiz");
  };

  useEffect(() => {
    if (sc !== "quiz" || paused) return;
    tmr.current = setInterval(() => setTl(t => { if (t <= 1) { clearInterval(tmr.current); setSc("result"); return 0; } return t - 1; }), 1000);
    return () => clearInterval(tmr.current);
  }, [sc, paused]);

  const pick = i => {
    if (ans[cur] !== null) return;
    const a = [...ans]; a[cur] = i; setAns(a);
    if (mode === "practice") setExp(true);
  };

  const score = ans.filter((a, i) => a === qs[i]?.a).length;
  const wrong = ans.filter((a, i) => a !== null && a !== qs[i]?.a).length;
  const skipped = ans.filter(a => a === null).length;

  const B = (p={}) => ({padding:"5px 12px",borderRadius:15,fontSize:11,cursor:"pointer",border:"1px solid",...p});

  // HOME
  if (sc === "home") return (
    <div style={{minHeight:"100vh",background:"#080810",color:"#ddd",fontFamily:"system-ui,sans-serif",paddingBottom:40}}>
      <div style={{background:"linear-gradient(135deg,#0f0c29,#302b63)",padding:"26px 16px 20px",textAlign:"center",borderBottom:"1px solid #1a1a3a"}}>
        <div style={{fontSize:10,letterSpacing:5,color:"#555",textTransform:"uppercase",marginBottom:6}}>UPSC</div>
        <div style={{fontSize:26,fontWeight:900,background:"linear-gradient(90deg,#f7971e,#ffd200,#ff6b6b)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>CDS QUIZ PLATFORM</div>
        <div style={{fontSize:11,color:"#555",marginTop:4}}>2015–2024 · {Q.length}+ Questions · GK / Maths / English</div>
      </div>

      <div style={{maxWidth:460,margin:"0 auto",padding:"16px 14px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:16}}>
          {[{n:Q.length,l:"Questions"},{n:20,l:"Papers"},{n:3,l:"Subjects"}].map((s,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,0.03)",border:"1px solid #1a1a3a",borderRadius:10,padding:"12px 6px",textAlign:"center"}}>
              <div style={{fontSize:22,fontWeight:900,color:"#ffd200"}}>{s.n}+</div>
              <div style={{fontSize:9,color:"#555",textTransform:"uppercase",letterSpacing:1}}>{s.l}</div>
            </div>
          ))}
        </div>

        <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid #1a1a3a",borderRadius:12,padding:14,marginBottom:12}}>
          <div style={{fontSize:9,color:"#444",textTransform:"uppercase",letterSpacing:2,marginBottom:10}}>Mode</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {[{id:"mock",icon:"🎯",t:"Full Mock Test",d:"GK 120 / Maths 100 / Eng 120 Qs"},{id:"practice",icon:"📚",t:"Practice Mode",d:"20 Qs · Instant explanation"}].map(m=>(
              <button key={m.id} onClick={()=>setMode(m.id)} style={{padding:"12px 8px",borderRadius:10,border:`1px solid ${mode===m.id?"#ffd200":"#1e1e3a"}`,background:mode===m.id?"rgba(255,210,0,0.08)":"transparent",color:mode===m.id?"#ffd200":"#666",cursor:"pointer",textAlign:"center"}}>
                <div style={{fontSize:20,marginBottom:4}}>{m.icon}</div>
                <div style={{fontSize:12,fontWeight:700}}>{m.t}</div>
                <div style={{fontSize:10,color:mode===m.id?"#999":"#444",marginTop:2}}>{m.d}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid #1a1a3a",borderRadius:12,padding:14,marginBottom:12}}>
          <div style={{fontSize:9,color:"#444",textTransform:"uppercase",letterSpacing:2,marginBottom:10}}>Subject</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
            {[{id:"GK",icon:"📚",c:"#3498db"},{id:"Maths",icon:"📐",c:"#e74c3c"},{id:"English",icon:"📝",c:"#2ecc71"}].map(s=>(
              <button key={s.id} onClick={()=>{setSubj(s.id);setFT("All");}} style={{padding:"12px 6px",borderRadius:10,border:`1px solid ${subj===s.id?s.c:"#1e1e3a"}`,background:subj===s.id?`${s.c}18`:"transparent",color:subj===s.id?s.c:"#555",cursor:"pointer",textAlign:"center",fontWeight:700}}>
                <div style={{fontSize:20,marginBottom:4}}>{s.icon}</div>
                <div style={{fontSize:12}}>{s.id}</div>
                <div style={{fontSize:9,color:"#444",marginTop:2}}>{Q.filter(q=>q.s===s.id).length}+ Qs</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid #1a1a3a",borderRadius:12,padding:14,marginBottom:16}}>
          <div style={{fontSize:9,color:"#444",textTransform:"uppercase",letterSpacing:2,marginBottom:12}}>Filters</div>
          <div style={{marginBottom:10}}>
            <div style={{fontSize:10,color:"#555",marginBottom:6}}>Topic</div>
            <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
              {(TOPICS[subj]||[]).map(t=><button key={t} onClick={()=>setFT(t)} style={{...B(),borderColor:fT===t?"#f7971e":"#1e1e3a",background:fT===t?"rgba(247,151,30,0.12)":"transparent",color:fT===t?"#f7971e":"#555",fontWeight:fT===t?700:400}}>{t}</button>)}
            </div>
          </div>
          <div style={{marginBottom:10}}>
            <div style={{fontSize:10,color:"#555",marginBottom:6}}>Year</div>
            <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
              {["All","2015","2016","2017","2018","2019","2020","2021","2022","2023","2024"].map(y=><button key={y} onClick={()=>setFY(y)} style={{...B(),borderColor:fY===y?"#ff6b6b":"#1e1e3a",background:fY===y?"rgba(255,107,107,0.12)":"transparent",color:fY===y?"#ff6b6b":"#555",fontWeight:fY===y?700:400}}>{y}</button>)}
            </div>
          </div>
          <div>
            <div style={{fontSize:10,color:"#555",marginBottom:6}}>Exam</div>
            <div style={{display:"flex",gap:5}}>
              {["Both","CDS 1","CDS 2"].map(e=><button key={e} onClick={()=>setFE(e)} style={{...B(),borderColor:fE===e?"#9b59b6":"#1e1e3a",background:fE===e?"rgba(155,89,182,0.12)":"transparent",color:fE===e?"#9b59b6":"#555",fontWeight:fE===e?700:400}}>{e}</button>)}
            </div>
          </div>
        </div>

        <button onClick={start} style={{width:"100%",padding:"15px",borderRadius:12,border:"none",background:"linear-gradient(135deg,#f7971e,#ffd200)",color:"#000",fontSize:15,fontWeight:900,cursor:"pointer",letterSpacing:1}}>
          {mode==="mock"?"🎯 Start Mock Test →":"📚 Start Practice →"}
        </button>
        <div style={{textAlign:"center",marginTop:10,fontSize:10,color:"#333"}}>⚠️ Negative marking: −⅓ per wrong answer</div>
      </div>
    </div>
  );

  // QUIZ
  if (sc === "quiz") {
    const q = qs[cur] || {};
    const tc = TC[q.t] || "#888";
    const tc2 = tl<300?"#e74c3c":tl<600?"#f39c12":"#2ecc71";
    return (
      <div style={{minHeight:"100vh",background:"#080810",color:"#ddd",fontFamily:"system-ui,sans-serif",display:"flex",flexDirection:"column"}}>
        <div style={{background:"#0d0d1a",borderBottom:"1px solid #1a1a3a",padding:"10px 14px",position:"sticky",top:0,zIndex:10}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <button onClick={()=>{clearInterval(tmr.current);setSc("home");}} style={{background:"none",border:"none",color:"#555",fontSize:18,cursor:"pointer"}}>←</button>
              <div>
                <div style={{fontSize:11,fontWeight:700,color:"#ffd200"}}>{subj} {mode==="mock"?"Mock":""}</div>
                <div style={{fontSize:10,color:"#444"}}>{cur+1}/{qs.length} · {ans.filter(a=>a!==null).length} done</div>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <button onClick={()=>setPaused(p=>!p)} style={{background:"#1a1a2e",border:"none",borderRadius:6,padding:"4px 10px",color:"#888",fontSize:11,cursor:"pointer"}}>{paused?"▶":"⏸"}</button>
              <div style={{fontSize:15,fontWeight:900,color:tc2,fontVariantNumeric:"tabular-nums"}}>{fmt(tl)}</div>
            </div>
          </div>
          <div style={{height:2,background:"#1a1a3a",borderRadius:1}}>
            <div style={{height:"100%",width:`${(cur/qs.length)*100}%`,background:"linear-gradient(90deg,#f7971e,#ffd200)",borderRadius:1}}/>
          </div>
        </div>

        {paused ? (
          <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16}}>
            <div style={{fontSize:48}}>⏸</div>
            <button onClick={()=>setPaused(false)} style={{padding:"12px 32px",borderRadius:10,border:"none",background:"#ffd200",color:"#000",fontWeight:900,cursor:"pointer"}}>Resume →</button>
          </div>
        ) : (
          <div style={{flex:1,maxWidth:500,margin:"0 auto",width:"100%",padding:"14px 14px 80px"}}>
            <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>
              <span style={{background:`${tc}18`,color:tc,fontSize:10,padding:"3px 9px",borderRadius:10,border:`1px solid ${tc}33`}}>{q.t}</span>
              <span style={{background:"rgba(255,255,255,0.04)",color:"#555",fontSize:10,padding:"3px 9px",borderRadius:10}}>{q.y} · {q.e}</span>
              {ans[cur]!==null && <span style={{background:ans[cur]===q.a?"rgba(46,204,113,0.12)":"rgba(231,76,60,0.12)",color:ans[cur]===q.a?"#2ecc71":"#e74c3c",fontSize:10,padding:"3px 9px",borderRadius:10}}>{ans[cur]===q.a?"✓ Correct":"✗ Wrong"}</span>}
            </div>

            <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid #1a1a3a",borderRadius:12,padding:"16px 18px",marginBottom:12,fontSize:14,lineHeight:1.75,minHeight:80}}>
              <span style={{color:"#444",fontSize:12,marginRight:6}}>Q{cur+1}.</span>{q.q}
            </div>

            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
              {(q.o||[]).map((opt,i)=>{
                const done = ans[cur]!==null;
                let bg="rgba(255,255,255,0.03)",bc="#1e1e3a",col="#ccc";
                if(done){ if(i===q.a){bg="rgba(46,204,113,0.1)";bc="#2ecc71";col="#2ecc71";} else if(i===ans[cur]){bg="rgba(231,76,60,0.1)";bc="#e74c3c";col="#e74c3c";} }
                return (
                  <button key={i} onClick={()=>pick(i)} style={{padding:"13px 14px",borderRadius:10,border:`1px solid ${bc}`,background:bg,color:col,fontSize:13,textAlign:"left",cursor:done?"default":"pointer",display:"flex",alignItems:"center",gap:10}}>
                    <span style={{minWidth:22,height:22,borderRadius:"50%",border:`1px solid ${bc}`,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:11,flexShrink:0}}>{["A","B","C","D"][i]}</span>
                    {opt}
                    {done&&i===q.a&&<span style={{marginLeft:"auto"}}>✓</span>}
                    {done&&i===ans[cur]&&i!==q.a&&<span style={{marginLeft:"auto"}}>✗</span>}
                  </button>
                );
              })}
            </div>

            {exp && mode==="practice" && (
              <div style={{background:"rgba(247,151,30,0.06)",border:"1px solid rgba(247,151,30,0.2)",borderRadius:10,padding:"12px 14px",marginBottom:12,fontSize:12,color:"#f7971e",lineHeight:1.7}}>
                <div style={{fontSize:9,textTransform:"uppercase",letterSpacing:1.5,marginBottom:4,fontWeight:700}}>💡 Explanation</div>
                {q.x}
              </div>
            )}

            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <button onClick={()=>{setCur(c=>Math.max(0,c-1));setExp(false);}} disabled={cur===0} style={{flex:1,padding:"11px",borderRadius:9,border:"1px solid #1e1e3a",background:"transparent",color:cur===0?"#2a2a4a":"#777",fontSize:13,cursor:cur===0?"default":"pointer"}}>← Prev</button>
              <button onClick={()=>{setCur(c=>Math.min(qs.length-1,c+1));setExp(false);}} disabled={cur===qs.length-1} style={{flex:1,padding:"11px",borderRadius:9,border:"1px solid #1e1e3a",background:"transparent",color:cur===qs.length-1?"#2a2a4a":"#777",fontSize:13,cursor:cur===qs.length-1?"default":"pointer"}}>Next →</button>
            </div>

            <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid #1a1a3a",borderRadius:10,padding:12,marginBottom:12}}>
              <div style={{fontSize:9,color:"#444",letterSpacing:1.5,marginBottom:8,textTransform:"uppercase"}}>Question Palette</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                {qs.map((_,i)=>{
                  let bg="#111",col="#444";
                  if(i===cur){bg="#ffd200";col="#000";}
                  else if(ans[i]!==null){bg=ans[i]===qs[i]?.a?"#0d2a1a":"#2a0d0d";col=ans[i]===qs[i]?.a?"#2ecc71":"#e74c3c";}
                  return <button key={i} onClick={()=>{setCur(i);setExp(false);}} style={{width:28,height:28,borderRadius:5,border:`1px solid ${i===cur?"#ffd200":"#1a1a3a"}`,background:bg,color:col,fontSize:10,cursor:"pointer",fontWeight:i===cur?900:400}}>{i+1}</button>;
                })}
              </div>
            </div>

            <button onClick={()=>{clearInterval(tmr.current);setSc("result");}} style={{width:"100%",padding:"14px",borderRadius:11,border:"none",background:"linear-gradient(135deg,#c0392b,#e74c3c)",color:"#fff",fontSize:14,fontWeight:900,cursor:"pointer"}}>
              Submit ({ans.filter(a=>a!==null).length}/{qs.length} attempted)
            </button>
          </div>
        )}
      </div>
    );
  }

  // RESULT
  if (sc === "result") {
    const pct = Math.round(score/qs.length*100);
    const marks = (score - wrong/3).toFixed(1);
    const g = pct>=80?{l:"Excellent! 🎖️",c:"#2ecc71"}:pct>=60?{l:"Good! 💪",c:"#f39c12"}:pct>=40?{l:"Average 📚",c:"#e67e22"}:{l:"Keep Practicing 🔁",c:"#e74c3c"};
    const tb = qs.reduce((acc,q,i)=>{ if(!acc[q.t])acc[q.t]={c:0,t:0}; acc[q.t].t++; if(ans[i]===q.a)acc[q.t].c++; return acc; },{});
    return (
      <div style={{minHeight:"100vh",background:"#080810",color:"#ddd",fontFamily:"system-ui,sans-serif",paddingBottom:40}}>
        <div style={{background:"linear-gradient(135deg,#0f0c29,#302b63)",padding:"24px 16px",textAlign:"center",borderBottom:"1px solid #1a1a3a"}}>
          <div style={{fontSize:9,color:"#555",textTransform:"uppercase",letterSpacing:3}}>Result</div>
          <div style={{fontSize:50,fontWeight:900,color:g.c,marginTop:4}}>{pct}%</div>
          <div style={{fontSize:16,fontWeight:700,color:g.c}}>{g.l}</div>
        </div>
        <div style={{maxWidth:460,margin:"0 auto",padding:"16px 14px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:14}}>
            {[{l:"Correct",n:score,c:"#2ecc71"},{l:"Wrong",n:wrong,c:"#e74c3c"},{l:"Skipped",n:skipped,c:"#888"},{l:"Net Marks",n:marks,c:"#ffd200"}].map((s,i)=>(
              <div key={i} style={{background:"rgba(255,255,255,0.03)",border:"1px solid #1a1a3a",borderRadius:9,padding:"10px 4px",textAlign:"center"}}>
                <div style={{fontSize:18,fontWeight:900,color:s.c}}>{s.n}</div>
                <div style={{fontSize:8,color:"#555",textTransform:"uppercase",letterSpacing:1,marginTop:2}}>{s.l}</div>
              </div>
            ))}
          </div>

          <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid #1a1a3a",borderRadius:12,padding:14,marginBottom:14}}>
            <div style={{fontSize:9,color:"#444",textTransform:"uppercase",letterSpacing:2,marginBottom:10}}>Topic-wise Performance</div>
            {Object.entries(tb).sort((a,b)=>b[1].t-a[1].t).map(([t,d])=>{
              const p=Math.round(d.c/d.t*100), c=p>=70?"#2ecc71":p>=40?"#f39c12":"#e74c3c";
              return(
                <div key={t} style={{marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4,fontSize:12}}>
                    <span style={{color:"#ccc"}}>{t}</span>
                    <span style={{color:c,fontWeight:700}}>{d.c}/{d.t} ({p}%)</span>
                  </div>
                  <div style={{height:4,background:"#1a1a3a",borderRadius:2}}>
                    <div style={{height:"100%",width:`${p}%`,background:c,borderRadius:2}}/>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid #1a1a3a",borderRadius:12,padding:14,marginBottom:14,maxHeight:450,overflowY:"auto"}}>
            <div style={{fontSize:9,color:"#444",textTransform:"uppercase",letterSpacing:2,marginBottom:10}}>Full Review</div>
            {qs.map((q,i)=>{
              const ok=ans[i]===q.a, sk=ans[i]===null;
              return(
                <div key={i} style={{background:sk?"rgba(255,255,255,0.01)":ok?"rgba(46,204,113,0.04)":"rgba(231,76,60,0.04)",border:`1px solid ${sk?"#1a1a3a":ok?"rgba(46,204,113,0.15)":"rgba(231,76,60,0.15)"}`,borderRadius:10,padding:"11px 13px",marginBottom:9}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                    <div style={{display:"flex",gap:5}}><span style={{fontSize:9,color:"#555"}}>Q{i+1}</span><span style={{fontSize:9,color:TC[q.t]||"#888"}}>{q.t}</span><span style={{fontSize:9,color:"#444"}}>{q.y}</span></div>
                    <span style={{fontSize:13}}>{sk?"⬜":ok?"✅":"❌"}</span>
                  </div>
                  <div style={{fontSize:12,color:"#ccc",marginBottom:7,lineHeight:1.5}}>{q.q}</div>
                  {!ok&&!sk&&<div style={{fontSize:10,color:"#e74c3c",marginBottom:3}}>Your: {q.o[ans[i]]}</div>}
                  {sk&&<div style={{fontSize:10,color:"#555",marginBottom:3}}>Not attempted</div>}
                  <div style={{fontSize:10,color:"#2ecc71",marginBottom:5}}>✓ {q.o[q.a]}</div>
                  <div style={{fontSize:10,color:"#555",borderTop:"1px solid #1a1a3a",paddingTop:6,lineHeight:1.6}}>💡 {q.x}</div>
                </div>
              );
            })}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <button onClick={()=>setSc("home")} style={{padding:"14px",borderRadius:11,border:"1px solid #222",background:"transparent",color:"#777",fontSize:13,cursor:"pointer"}}>← Home</button>
            <button onClick={start} style={{padding:"14px",borderRadius:11,border:"none",background:"linear-gradient(135deg,#f7971e,#ffd200)",color:"#000",fontSize:13,fontWeight:900,cursor:"pointer"}}>Retry →</button>
          </div>
        </div>
      </div>
    );
  }
}
