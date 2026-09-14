# HydroSmart-MA: An open-source, satellite-driven decision support system for precision irrigation in water-scarce regions of Morocco

**Journal:** *SoftwareX* (Elsevier)  
**Authors:** Ahmed ID Machiche $^{1, *}$, Khadija Benhaourech $^{1}$, Prof. Omar Boutkhoum $^{1}$  
$^{1}$ *Department of Informatique Development, Chouaib Doukkali University, El Jadida, Morocco*  
$^{*}$ *Corresponding author: idmachicheahmed59@gmail.com*

---

## Abstract

Morocco is experiencing an unprecedented water stress crisis, with groundwater depletion rates in agricultural basins like Souss-Massa exceeding sustainable recharges by over 300 million $\text{m}^3$ annually. Traditional irrigation scheduling relies on subjective human intuition or rigid, calendar-based intervals, leading to severe water waste or crop stress. To address this challenge, we introduce **HydroSmart-MA**, an open-source, multi-platform decision support software designed to compute crop-specific, high-precision irrigation scheduling in real-time. The platform consists of a Next.js administrative web dashboard and a Flutter mobile application for smallholder farmers, connected through a unified Supabase cloud database. HydroSmart-MA calculates daily reference evapotranspiration ($ET_0$) using the FAO-56 Penman-Monteith equation driven by real-time local weather API coordinates. To solve the problem of field-specific, dynamic crop coefficient ($K_c$) estimation, the software integrates live Sentinel-2 satellite imagery via the Agro Monitoring API, converting Normalized Difference Vegetation Index (NDVI) measurements into daily crop water needs. Furthermore, it models daily root zone soil water depletion ($D_r$) to trigger irrigation recommendations only when the readily available water (RAW) is depleted. This paper describes the software's architecture, key functionalities, mathematical models, illustrative Moroccan crop scenarios, and its educational and economic impacts.

**Keywords:** Irrigation efficiency, Precision Agriculture, Evapotranspiration, FAO-56, Next.js, Flutter, Morocco

---

## Metadata

### Code Metadata

| Nr. | Code Metadata Description | Metadata |
|:---|:---|:---|
| C1 | Current code version | 1.0.0 |
| C2 | Permanent link to code/repository | [https://github.com/ahmed-id-machiche/HydroSmart-MA](https://github.com/ahmed-id-machiche/HydroSmart-MA) |
| C3 | Permanent link to Reproducible Capsule | [https://github.com/ahmed-id-machiche/HydroSmart-MA](https://github.com/ahmed-id-machiche/HydroSmart-MA) |
| C4 | Legal Code License | Apache License 2.0 |
| C5 | Code versioning system used | git |
| C6 | Software code languages, tools, and services used | Next.js, Flutter, Supabase |
| C7 | Compilation requirements & dependencies | Node.js $\ge$ 18.0, Flutter SDK $\ge$ 3.16, Dart SDK $\ge$ 3.2 |
| C8 | Support email for questions | idmachicheahmed59@gmail.com, benhaourechkhadija@gmail.com |

### Software Metadata

| Nr. | (Executable) Software Metadata Description | Metadata |
|:---|:---|:---|
| S1 | Current software version | 1.0.0 |
| S2 | Permanent link to executables of this version | [https://github.com/ahmed-id-machiche/HydroSmart-MA](https://github.com/ahmed-id-machiche/HydroSmart-MA) |
| S3 | Legal Software License | Apache License 2.0 |
| S4 | Computing platforms / Operating Systems | Android, iOS, Web Browsers |
| S5 | Installation requirements & dependencies | Mobile: Flutter SDK $\ge$ 3.16, Dart SDK $\ge$ 3.2, Android $\ge$ 10.0, iOS $\ge$ 14.0<br>Web: Node.js $\ge$ 18.0, Next.js $\ge$ 14.0, TypeScript $\ge$ 5.0<br>Database: Supabase / PostgreSQL |
| S6 | Link to user manual | [https://github.com/ahmed-id-machiche/HydroSmart-MA](https://github.com/ahmed-id-machiche/HydroSmart-MA) |
| S7 | Support email for questions | idmachicheahmed59@gmail.com, benhaourechkhadija@gmail.com |

---

## 1. Motivation and Significance

Morocco's agricultural sector represents a critical pillar of the national economy, contributing roughly 14% to the GDP and employing over 40% of the total workforce [1]. Yet this sector is simultaneously the country's largest consumer of freshwater resources, accounting for more than 85% of total national freshwater withdrawals. This structural dependency creates a profound vulnerability: the viability of Moroccan agriculture is now inseparably linked to the availability of an increasingly scarce resource.

The severity of this water stress is most acute in the southern agricultural basins, particularly the Souss-Massa region — a strategic horticultural hub that supplies a significant share of both domestic consumption and European export markets, producing tomatoes, citrus fruits, and early vegetables at industrial scale. The region's agricultural productivity rests almost entirely on intensive groundwater extraction from the Chtouka and Souss aquifer systems. These aquifers are being drawn down at rates exceeding natural recharge by over 300 million $\text{m}^3$ annually, a trajectory that hydrologists classify as structurally unsustainable and that, if left unaddressed, threatens the long-term viability of the entire regional farming economy [2].

Climate change has drastically exacerbated this pre-existing fragility. Morocco has experienced a succession of extreme droughts over the past decade, with average annual rainfall declining significantly across the Atlas watershed regions that historically recharged these aquifers. Rising mean temperatures directly increase atmospheric evaporative demand, amplifying the crop water requirements that farmers must meet through irrigation. According to the FAO's regional water stress indices, Morocco now ranks among the most water-stressed countries globally on a per-capita renewable water availability basis.

Traditional irrigation practices in this context are inadequate. Flood and furrow irrigation, while gradually being replaced, still account for a measurable share of water application, particularly on smaller holdings where infrastructure investment is prohibitive. Even where localized drip irrigation systems (*goutte-à-goutte*) have been deployed — often with the support of government subsidization programs under Morocco's *Plan Maroc Vert* and *Green Generation 2020–2030* strategies — the scheduling of water application remains largely disconnected from real-time agronomic conditions. Farmers routinely apply water based on fixed calendar intervals, rule-of-thumb volumes inherited through generational practice, or subjective assessments of soil and crop appearance. This approach leads to two categories of inefficiency: over-irrigation, which waterlogs root zones, leaches soil nutrients, and accelerates aquifer depletion; and under-irrigation, which induces water stress at critical phenological stages, directly reducing yield quality and quantity.

Precision irrigation attempts to eliminate these inefficiencies by applying water at rates and volumes that match the actual daily crop evapotranspiration ($ET_c$), a quantity that varies continuously as a function of local atmospheric conditions, canopy development stage, and soil moisture status. The scientific framework for computing this quantity — the FAO-56 Penman-Monteith methodology — is well-established and internationally validated [1]. The barrier to its adoption, however, has been infrastructural. Existing precision irrigation decision support systems (DSS) universally presuppose the deployment of physical sensing infrastructure at or near the target field: in-situ soil moisture probes, micro-meteorological stations, electronic flow meters, and multi-depth tensiometers. This hardware-dependent paradigm presents structural barriers that are disqualifying for the majority of Moroccan smallholders:

- **High Capital Expenses:** The acquisition and installation of a minimal field-grade sensor array typically costs between 2,000 and 8,000 USD per plot, a capital outlay entirely beyond the financial capacity of the average smallholder managing between 1 and 5 hectares.
- **Maintenance Barriers:** Soil salinity degrades electrodes, mechanical tillage operations routinely damage buried probes, and recalibration requires technical expertise unavailable in remote rural areas.
- **Spatial Representativeness:** A single point probe captures conditions within a few cubic decimetres, whereas Moroccan agricultural soils exhibit significant spatial variability across a single parcel.
- **Connectivity and Digital Literacy:** Many farming operations in key production regions are located in areas with weak cellular data infrastructure.

Several software tools have previously attempted to address crop water management and irrigation scheduling: **CROPWAT**, developed by the FAO, operates as an offline desktop application requiring manual weather entries without real-time API or mobile support [1]. **AquaCrop** functions as a simulation environment rather than an operational daily DSS. **IrriSAT** pioneered satellite-derived crop coefficients from MODIS imagery but is geographically restricted and requires paid subscriptions. Commercial platforms like **CropX** and **Hortau** depend entirely on proprietary in-field sensor hardware.

To overcome these structural barriers, **HydroSmart-MA** introduces a software-only, zero-hardware decision support system. The platform substitutes physical field sensors with two high-quality remote data streams: real-time local weather parameters retrieved via the OpenWeather API, and live Sentinel-2 satellite multispectral imagery retrieved via the Agro Monitoring API. Sentinel-2 provides freely accessible 10-metre-resolution optical imagery on a 5-day revisit cycle. By deriving a dynamic, plot-specific $K_c$ from live Normalized Difference Vegetation Index (NDVI) measurements rather than static lookup tables, HydroSmart-MA captures actual vegetative development in real time.

---

## 2. Software Description

HydroSmart-MA is structured as a decoupled, multi-client software ecosystem sharing an abstracted cloud storage database layer. The platform was engineered around three foundational design principles:
1. **Hardware Independence:** Every data input required by the agronomic engine is derived from remote, API-accessible sources.
2. **Cross-Platform Accessibility:** The system is fully operational on low-end Android smartphones for field farmers and desktop web browsers for administrators.
3. **Computational Transparency:** Mathematical models follow peer-reviewed FAO-56 formulations so outputs can be independently verified.

### 2.1. Software Architecture

The architecture follows a formal three-tier model:
- **User Interface (UI) Layer:**
  - *Flutter Mobile App (Farmers):* Cross-platform mobile UI providing real-time monitoring panels, field management, interactive alerts, and water visualizations.
  - *Next.js Web Dashboard (Admins):* Desktop supervisor dashboard for system administration, user management, cross-plot analytics, and operational reporting.
- **Business Logic Layer:**
  - *User Auth & Management:* Secures login parameters via Supabase JWT auth.
  - *Field & Crop Management:* Processes user-defined parcel boundaries and crop agronomic constants.
  - *Algorithm Engine Core:* Computes daily reference evapotranspiration ($ET_0$) and manages dynamic satellite spectral adjustments.
- **Data Access Layer:**
  - *External APIs:* Connects to OpenWeather API (weather metrics) and Agro Monitoring API (Sentinel-2 NDVI & soil moisture parameters).
  - *Supabase PostgreSQL Database:* Cloud-hosted relational database with spatial PostGIS extensions for field boundaries, sensor logs, and user profiles.

---

### 2.2. Software Functionalities

HydroSmart-MA handles data processing asynchronously across a step-by-step pipeline:
1. **Farmer Authentication:** Secure login/registration and single sign-on (SSO).
2. **Crop & Soil Configuration:** Initializes crop taxonomy (e.g., Tomato, Olive) and baseline soil classifications.
3. **Plot GPS Boundaries Selection:** Interactive mapping interface to drop pins or draw custom vector bounds for farming plots.
4. **Plot Metadata API Sync:** Synchronizes plot configuration metadata with cloud storage.
5. **Synchronous Data Ingestion Loop:** Parallel queries fetching weather parameters (wind, temperature, humidity) and Sentinel-2 satellite data (NDVI, soil moisture).
6. **FAO-56 Evapotranspiration Core:** On-the-fly calculation of daily reference evapotranspiration ($ET_0$) and actual crop water requirement ($ET_c$).
7. **Soil Water Deficit Modeling:** Water balance tracking to calculate root zone depletion ($D_r$).
8. **Irrigation Recommendation Generation:** Converts soil water deficits into clear, actionable advice on gross water volumes ($m^3$) and pumping runtimes.
9. **Irrigation Event Logging:** Allows farmers to confirm and log watering events in a historical ledger.

---

### 2.3. Core Mathematical Models

#### 2.3.1. Penman-Monteith Reference Evapotranspiration ($ET_0$)

Daily atmospheric water demand ($mm/\text{day}$) is modeled using the FAO-56 Penman-Monteith equation:

$$ET_0 = \frac{0.408 \Delta (R_n - G) + \gamma \frac{900}{T + 273} u_2 (e_s - e_a)}{\Delta + \gamma (1 + 0.34 u_2)}$$

Where:
- $\Delta$: slope of the saturation vapor pressure curve ($kPa/^\circ\text{C}$)
- $R_n$: net radiation at the crop surface ($MJ/m^2/\text{day}$)
- $G$: soil heat flux density ($MJ/m^2/\text{day}$, assumed $0$ for daily averages)
- $T$: mean daily air temperature at 2-metre height ($^\circ\text{C}$)
- $u_2$: wind speed at 2-metre height ($m/s$)
- $(e_s - e_a)$: vapor pressure deficit ($kPa$)
- $\gamma$: psychrometric constant ($kPa/^\circ\text{C}$)

#### 2.3.2. Dynamic $K_c$ from Satellite NDVI

HydroSmart-MA computes the actual crop coefficient ($K_c$) using live satellite-derived NDVI values:

$$K_c = 1.25 \times NDVI + 0.2$$

Subject to boundary conditions: $0.15 \le K_c \le 1.25$. If satellite data is temporarily unavailable due to cloud cover, the engine falls back to default FAO-56 lookup parameters.

#### 2.3.3. Daily Soil Water Balance Model

When soil moisture ($SM, m^3/m^3$) is fetched, root zone depletion $D_r$ ($mm$) is computed:

$$D_r = \max\left(1000 \cdot (FC - SM) \cdot Z_r, \; 0\right)$$

Where $FC$ is field capacity and $Z_r$ is active root depth ($m$).

The critical threshold Readily Available Water (RAW) is calculated as:

$$TAW = 1000 \cdot (FC - PWP) \cdot Z_r$$

$$RAW = p \cdot TAW$$

Where $PWP$ is permanent wilting point and $p$ is the soil depletion fraction. If $D_r \ge RAW$, net irrigation requirement ($I_{net}, mm$) is triggered:

$$I_{net} = \max(D_r - \text{Rainfall}, \; 0)$$

Otherwise, $I_{net} = 0$ and no irrigation is recommended.

---

### 2.4. Software Technologies

- **Frontend:** Flutter & Dart (Mobile app cross-compiled for Android/iOS with local caching for offline field resilience) and Next.js 16 with React 19 & TypeScript (Admin web portal with Server-Side Rendering).
- **Backend:** Next.js API Routes operating in a serverless architecture for scalable computation.
- **Database & Cloud:** Supabase with PostgreSQL for relational storage, PostGIS spatial queries, and secure JWT authentication.
- **Data Streams:** OpenWeather API and Agro Monitoring API (Sentinel-2 multispectral satellite data).

---

## 3. Illustrative Examples

### 3.1. User Interface Visualization (Mobile App)
- **Secure Access Gateway:** Mobile authentication with SSO support and language localization (EN/FR/AR).
- **Main Dashboard:** Real-time weather cards, current plot recommendation alerts ($m^3$), and quick deployment of the built-in AI assistant.
- **AI Assistant:** Conversational natural-language interface allowing farmers to query atmospheric trends, plot status, and agronomic advice.
- **Field CRUD Management:** Interactive panels to add new parcels by dropping map pins, specifying crop types, plot surface areas, and soil classifications.
- **Agronomic Output & History:** Clear display of daily water needs ($mm$), reference $ET_0$, calculated pumping runtimes (minutes), and 7-day historical audit charts.

### 3.2. Admin Interface Visualization (Web Dashboard)
- **Supervisor Portal:** Restricted desktop login for regional agricultural officers.
- **Macro Analytics Dashboard:** Global metrics summarizing total registered farmers, active plots, total recommended water volumes ($m^3$), and interactive spatial Leaflet maps showing plot boundaries.
- **Farmers & Plots Management Grid:** Sortable and exportable tables detailing user accounts, active fields, total water footprints, and soil configurations.
- **Recommendation & History Audit Logs:** Complete historical audit trail tracking calculated water balances and recommendation timestamps.

---

## 4. Impact

### 4.1. Target User Bases
1. **Smallholder Farmers:** Access daily, actionable irrigation volumes ($m^3$) and pumping runtimes tailored to their specific plots without spending thousands of dollars on physical sensors.
2. **Agricultural Administrators:** Monitor regional water consumption patterns, track canopy development (NDVI) across agricultural basins, and assess groundwater conservation.
3. **Agronomic Researchers:** Access a standardized, open-source digital framework for modeling crop water needs.

### 4.2. Research Workflow Transformation
- **Zero-Hardware Regional Modeling:** Enables large-scale simulation of soil water depletion curves using open satellite feeds.
- **Empirical Model Calibration:** Allows import of custom GIS shapefiles and dynamic crop coefficients ($K_c$).
- **Stateless API as Simulation Benchmark:** Academics can query `/api/recommendations` to run climate change and water stress scenarios.

---

## 5. Conclusions & Future Perspectives

### 5.1. Current Limitations
- **Cloud Cover Vulnerability:** Optical Sentinel-2 imagery cannot penetrate heavy cloud cover during rainy periods (mitigated by FAO-56 fallbacks).
- **Temporal Resolution:** 5-day Sentinel-2 revisit cycle limits tracking rapid growth spikes.
- **Spatial Resolution Limits:** 10-metre pixel resolution may produce mixed-pixel errors on small, fragmented plots.

### 5.2. Future Perspectives
- **Multi-Sensor Data Fusion:** Integrating Landsat-8 and Sentinel-1 synthetic aperture radar (SAR) to penetrate cloud cover.
- **Predictive Machine Learning:** Integrating LSTM neural networks to forecast soil drying curves 3 days in advance.
- **IoT Edge Automation:** ESP32 microcontroller integration to automatically actuate physical solenoid valves based on HydroSmart-MA recommendations.

---

## References

1. R. G. Allen, L. S. Pereira, D. Raes, M. Smith, *Crop Evapotranspiration – Guidelines for Computing Crop Water Requirements*, FAO Irrigation and Drainage Paper 56, FAO, Rome, 1998.
2. W. G. M. Bastiaanssen, M. Menenti, R. A. Feddes, A. A. M. Holtslag, *A remote sensing surface energy balance algorithm for land (SEBAL). 1. Formulation*, J. Hydrol. 212 (1998) 198–212.
3. M. Rouze et al., *Satellite-driven irrigation scheduling using Sentinel-2 imagery in semi-arid environments*, Agric. Water Manage. 244 (2021) 106520.
4. J. El Hachimi, A. El Harti, R. Lhissou, J.E. Ouzemou, M. Chakouri, A. Jellouli, *Combination of Sentinel-2 Satellite Images and Meteorological Data for Crop Water Requirements Estimation in Intensive Agriculture*, Agriculture 2022;12(8):1168.
5. L.S. Pereira, P. Paredes, D.J. Hunsaker, R. López-Urrea, Z. Mohammadi Shad, *Standard single and basal crop coefficients for field crops. Updates and advances to the FAO56 crop water requirements method*, Agric. Water Manage. 2021; 243:106466.
6. A. Nagy, N.É. Kiss, E. Buday-Bódi, T. Magyar, F. Cavazza, S.L. Gentile, H. Abdullah, J. Tamás, Z.Z. Fehér, *Precision Estimation of Crop Coefficient for Maize Cultivation Using High-Resolution Satellite Imagery to Enhance Evapotranspiration Assessment in Agriculture*, Plants 2024;13(9):1212.
7. S. Bousbih, M. Zribi, M. El Hajj, N. Baghdadi, Z. Lili-Chabaane, Q. Gao, P. Fanise, *Soil Moisture and Irrigation Mapping in A Semi-Arid Region, Based on the Synergetic Use of Sentinel-1 and Sentinel-2 Data*, Remote Sensing 2018;10(12):1953.
8. C. Kamienski, J.P. Soininen, M. Taumberger, R. Dantas, A. Toscano, T. Salmon Cinotti, R. Filev Maia, A. Torre Neto, *Smart Water Management Platform: IoT-Based Precision Irrigation for Agriculture*, Sensors 2019;19(2):276.
9. A. El Beltagy et al., *GRACE TWS groundwater depletion climate variability Morocco 2002-2020*, Groundw Sustain Dev 2022;16:100713.
10. A. Outamane et al., *ML drought assessment Morocco Upper Drâa Basin SPI SPEI 1980-2019*, J Arid Environ 2024;221:105120.
11. A. Karmaoui et al., *GIS remote sensing ML groundwater recharge sustainable Middle Draa Valley Morocco*, Water MDPI 2025;17(15):2336.
12. A.N. French, D.J. Hunsaker, C.A. Sanchez, *Satellite-based NDVI crop coefficients and evapotranspiration with eddy covariance validation for multiple durum wheat fields in the US Southwest*, Agric Water Manage 2020; 239:106266.
13. Z. Gu et al., *Development of an irrigation scheduling software based on model predicted crop water stress*, Comput. Electron. Agric. (2017).
14. H. Li et al., *Web-based irrigation decision support system with limited inputs for farmers*, Agric. Water Manage. (2018).
