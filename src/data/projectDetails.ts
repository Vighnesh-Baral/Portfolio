export type ProjectDetail = {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  status: string;
  tags: string[];
  overview: string;
  problem: string;
  approach: { title: string; description: string }[];
  dataPoints: { value: string; label: string }[];
  workflow: { number: string; title: string; description: string }[];
  evaluation: string;
  limitations: string[];
  nextSteps: string[];
  accent: 'formula' | 'football';
  githubUrl: string;
  demoVideoId: string;
  screenshots: { src: string; alt: string; caption: string }[];
  architecture: { title: string; description: string }[];
  evaluationMetrics: { value: string; label: string; note?: string }[];
};

export const projectDetails: ProjectDetail[] = [
  {
    slug: 'grand-prix-predictor',
    number: '01',
    title: 'The Grand Prix Predictor',
    eyebrow: 'FORMULA 1 · MACHINE LEARNING · SPORTS ANALYTICS',
    summary: 'An independent Formula 1 intelligence platform with staged Pole and Race prediction modes, historical session data, circuit context and analysis across the race weekend.',
    status: 'Portfolio case study',
    tags: ['Python', 'React', 'FastAPI', 'scikit-learn', 'XGBoost', 'Jolpica', 'TIF1', 'OpenF1'],
    overview: 'The Grand Prix Predictor is organised around two connected prediction systems: a Pole Predictor and a Race Predictor. The goal is to make predictions in stages, using only the information that would be available at the selected point in a race weekend.',
    problem: 'Formula 1 performance is influenced by more than a driver’s historical finishing position. Circuit characteristics, car and driver performance, practice pace, qualifying context and race conditions all contribute. A useful prediction workflow therefore needs to respect when each piece of information becomes available.',
    approach: [
      { title: 'Two prediction systems', description: 'The Pole Predictor estimates qualifying performance. The Race Predictor estimates race outcomes and can operate before or after qualifying.' },
      { title: 'Progressive information', description: 'Prediction modes distinguish between a baseline forecast made before practice and modes that progressively incorporate FP1, FP2 and FP3 information.' },
      { title: 'Race weekend context', description: 'The prediction workflow combines constructor and driver form, circuit history, weather context, practice pace and grid information according to the selected prediction cutoff.' },
      { title: 'Prediction modes by session', description: 'Pole forecasts run before practice or after progressive FP1, FP1+FP2 and FP1+FP2+FP3 cutoffs. Race forecasts run before or after qualifying, with the mode before qualifying using a projected grid rather than later qualifying data.' },
      { title: 'Race outcome simulation', description: 'The race workflow uses Monte Carlo simulation across the full field to estimate winner and podium chances while accounting for driver DNF risk. The repository notes that these estimates are not externally calibrated.' },
    ],
    dataPoints: [
      { value: '10,279', label: 'Practice session records' },
      { value: '3,868', label: 'Qualifying records' },
      { value: '3,876', label: 'Race records' },
      { value: '612', label: 'Sprint records' },
    ],
    workflow: [
      { number: '01', title: 'Collect', description: 'Gather practice, qualifying, race, sprint and event information from FastF1, Jolpica, TIF1 and OpenF1.' },
      { number: '02', title: 'Prepare', description: 'Standardise event and driver identifiers, resolve naming conflicts and organise session data into tables ready for model training.' },
      { number: '03', title: 'Engineer features', description: 'Build features around driver form, car performance, session pace, grid context and circuit conditions, using only information available at the selected stage of the weekend.' },
      { number: '04', title: 'Predict', description: 'Run the appropriate prediction mode based on the information available before practice, after practice, before qualifying or after qualifying.' },
    ],
    evaluation: 'The repository reports 96 passing automated tests for the v0.9.3 build environment. These tests cover software behaviour and identity matching regressions; they are not a measure of prediction accuracy. The current README does not publish a final qualifying or race prediction score, so no predictive accuracy claim is made here.',
    limitations: [
      'Session data is not equally available for every season, event or driver; missingness needs to be handled explicitly.',
      'Driver and team identifiers can differ between data providers and require careful reconciliation.',
      'A prediction made before a session must not use information from a later session. Dataset construction must respect session timing to avoid leakage.',
      'Weather, safety car events and race incidents can introduce uncertainty that historical pace alone cannot explain. Race simulation probabilities are not externally calibrated.',
    ],
    nextSteps: [
      'Run the real-data migration and identity audit against the current local dataset.',
      'Complete validation for the Pole and Race prediction scenarios using the correct session cutoff.',
      'Publish separate qualifying and race holdout metrics with calibration checks.',
      'Continue auditing session coverage across data providers and missingness.',
    ],
    accent: 'formula',
    githubUrl: 'https://github.com/Vighnesh-Baral/The-Grand-Prix-Predictor',
    demoVideoId: '1seCK6CgGWUpndG9jEYKCRL-8wHNyxPTz',
    screenshots: [
      { src: '/projects/grand-prix/homepage.png', alt: 'The Grand Prix Predictor homepage with a dark motorsport visual identity and 3D Formula 1 car', caption: 'Platform homepage' },
      { src: '/projects/grand-prix/pole-predictor.png', alt: 'Pole Predictor interface showing a forecast created before free practice and a driver contender ranking', caption: 'Pole Predictor' },
      { src: '/projects/grand-prix/race-predictor.png', alt: 'Race Predictor interface showing expected finishing positions and driver outcome probabilities', caption: 'Race Predictor' },
    ],
    architecture: [
      { title: 'Frontend · React + Vite', description: 'The interactive motorsport intelligence interface, including prediction workflows and intelligence dashboards.' },
      { title: 'Backend · FastAPI', description: 'Serves prediction workflows and connects the interface to data processing and model inference.' },
      { title: 'Data ingestion · Jolpica, TIF1, OpenF1', description: 'Jolpica supplies historical results and calendars; TIF1 provides public historical session timing and lap data; OpenF1 supplements session and weather data.' },
      { title: 'Weather · Open-Meteo', description: 'Archived and live race-start weather context is used alongside observed session weather.' },
      { title: 'Machine learning · scikit-learn + XGBoost', description: 'Models are selected using chronological validation so training and evaluation respect the order of race weekends.' },
      { title: 'Persistence · CSV + joblib', description: 'Local CSV tables hold collected data, while trained model artifacts are persisted with joblib.' },
    ],
    evaluationMetrics: [
      { value: '96', label: 'Automated tests passed', note: 'Repository README reports this for the v0.9.3 build environment; this is software regression coverage, not predictive accuracy.' },
      { value: '2018 to 2026', label: 'Historical session coverage', note: 'The repository describes historical practice backfill over this period, subject to session availability.' },
      { value: 'Not published', label: 'Verified holdout prediction score', note: 'The current README does not publish a final qualifying or race prediction score.' },
    ],
  },
  {
    slug: 'premier-league-predictor',
    number: '02',
    title: 'PitchIQ',
    eyebrow: 'PREMIER LEAGUE · MACHINE LEARNING · FOOTBALL INTELLIGENCE',
    summary: 'A football intelligence platform estimating Premier League home, draw and away probabilities, with matchday forecasts and Monte Carlo season-table simulations.',
    status: 'v2.5 · Backtested',
    tags: ['Python', 'Pandas', 'scikit-learn', 'XGBoost', 'Elo Ratings', 'Dixon and Coles', 'FastAPI'],
    overview: 'PitchIQ estimates Home / Draw / Away probabilities for Premier League fixtures. Its v2.5 engine uses a feature pipeline that prevents data leakage by relying only on information available before each match. It combines seven models with equal weights, with dynamic ratings at the centre of the prediction process. The same prediction engine supports the Match Predictor, Matchday Predictor and Monte Carlo Table Predictor, alongside team and player intelligence views.',
    problem: 'Football outcomes are noisy, and historical statistics can become stale as teams change. The engineering challenge is to construct features available before each match, evaluate models chronologically, and report weaknesses honestly, especially the difficulty of separating draws from wins.',
    approach: [
      { title: 'Feature engine that prevents data leakage', description: 'A stateful feature engine creates each fixture from information available before that date. The final v2.5 test covers the 2024/25 and 2025/26 seasons.' },
      { title: 'Current team form', description: 'Dynamic Elo, online attack/defence ratings, form over the previous five and ten matches, venue form and performance adjusted for opponent strength capture changing team strength.' },
      { title: 'An ensemble of seven models', description: 'The production recipe combines Elo and logistic classifiers, Random Forest, XGBoost, Poisson goal models and Dixon and Coles candidates, assigning equal weight to each model.' },
      { title: 'Venue and schedule context', description: 'Venue form, rest and fixture load contribute to the feature set. Home advantage is learned from historical results rather than imposed as a fixed multiplier.' },
    ],
    dataPoints: [
      { value: '1,853', label: 'Home wins in historical sample' },
      { value: '990', label: 'Draws in historical sample' },
      { value: '1,337', label: 'Away wins in historical sample' },
      { value: '4,180', label: 'Matches represented in outcome counts' },
    ],
    workflow: [
      { number: '01', title: 'Collect and reconcile', description: 'Assemble historical Premier League results and fixture schedules, then validate team names, dates and result coverage across sources.' },
      { number: '02', title: 'Build features available before each match', description: 'Update dynamic Elo and attack/defence ratings, rolling form, venue form, shots on target, rest, fixture load and head to head signals using only information from earlier matches.' },
      { number: '03', title: 'Compare model candidates', description: 'Evaluate logistic, Random Forest, XGBoost, Poisson and Dixon and Coles approaches using chronological tuning and model selection windows.' },
      { number: '04', title: 'Freeze and backtest', description: 'Freeze the production recipe of seven equally weighted models, then report results on the final 2024/25 to 2025/26 test window.' },
    ],
    evaluation: 'On a final test set of 760 matches, the v2.5 ensemble with equal weights reached 50.0% accuracy, 1.0091 log loss and a 0.6046 Brier score, compared with 41.7% accuracy, 1.0834 log loss and a 0.6564 Brier score for a climatology baseline. The improvement is not statistically conclusive (95% interval from a paired bootstrap for the log loss difference: negative 0.030 to positive 0.002). Draw recall remains 0.0%, so the model does not reliably identify draws.',
    limitations: [
      'The repository snapshot notes that only 60 of 100 played 2026/27 matches were known at match level, so form indicators may be based on results from a few matches earlier.',
      'Player strength features are not part of the v2.5 prediction pipeline. FPL and FBref ratings appear only on the intelligence pages.',
      'Draws remain a major weakness: draw recall is 0.0% in the reported v2.5 final test, and the repository reports that draw probabilities are not sufficiently separable.',
      'The final test window was also used to report v2.4, so it is not a fully independent comparison with v2.4. The v2.5 model did not use that window when selecting its models.',
    ],
    nextSteps: [
      'Integrate and validate historical player strength features before allowing them to affect match probabilities.',
      'Refresh the incomplete current season match results and fixture schedule.',
      'Continue improving draw separation without distorting probability calibration.',
      'Monitor chronological backtests and report uncertainty intervals alongside headline metrics.',
    ],
    accent: 'football',
    githubUrl: 'https://github.com/Vighnesh-Baral/EPL-Match-Outcome-Predictor',
    demoVideoId: '198BHy8cUPbQi0jSM9Ljm30FPZaMpEsdi',
    screenshots: [
      { src: '/projects/pitchiq/homepage.png', alt: 'PitchIQ football intelligence platform homepage in a light beige and green theme', caption: 'PitchIQ homepage' },
      { src: '/projects/pitchiq/match-predictor.png', alt: 'PitchIQ Match Predictor comparing Arsenal and Manchester City with home draw away probabilities', caption: 'Match Predictor' },
      { src: '/projects/pitchiq/matchday-predictor.png', alt: 'PitchIQ Matchday Predictor showing fixture probabilities for each round and confidence summaries', caption: 'Matchday Predictor' },
      { src: '/projects/pitchiq/table-predictor.png', alt: 'PitchIQ Table Predictor showing a Monte Carlo season simulation and projected Premier League standings', caption: 'Table Predictor' },
    ],
    architecture: [
      { title: 'Feature engine', description: 'A stateful feature engine creates the same feature representation for historical training rows and live fixtures. Each fixture is represented using information available before that date’s results are applied.' },
      { title: 'Ratings and match context', description: 'Dynamic Elo and online attack/defence ratings form the core signal, with rolling and opponent-adjusted form, venue form, shots on target, rest, fixture load and records from previous meetings.' },
      { title: 'Model candidates', description: 'The project compares Elo and logistic classifiers, Random Forest, XGBoost, Poisson goal models for home and away teams and a Dixon and Coles model with weights that decay over time.' },
      { title: 'Production ensemble', description: 'The v2.5 production recipe combines seven equally weighted models. Home advantage is learned from match results rather than added as a manual multiplier.' },
      { title: 'Chronological evaluation', description: 'Tuning, model selection and final testing use separate season windows. The final test window is 2024/25 and 2025/26.' },
      { title: 'Prediction products', description: 'The same prediction engine powers Match Predictor and Matchday Predictor; the Table Predictor simulates remaining fixtures to estimate final standings.' },
    ],
    evaluationMetrics: [
      { value: '50.0%', label: 'v2.5 accuracy', note: 'Final test set of 760 matches. Baseline climatology accuracy was 41.7%.' },
      { value: '1.0091', label: 'Log loss', note: 'Lower is better; climatology baseline 1.0834 and shipped v2.4 model 1.0233.' },
      { value: '0.6046', label: 'Brier score', note: 'Lower is better; climatology baseline 0.6564 and shipped v2.4 model 0.6151.' },
      { value: '0.0%', label: 'Draw recall', note: 'The current model still does not reliably identify draws; this limitation is explicitly reported.' },
    ],
  },
];
