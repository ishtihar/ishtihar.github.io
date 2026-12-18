"use strict";
const depth = {
excel: {
  why:"Excel mein data ek table mein hota hai. Cell ek chhota box hai (jaise B2), formula calculation karta hai, aur Pivot Table bahut saari rows ko chhoti summary mein badalta hai.",
  weeks:[
    ["Week 1 · Spreadsheet basics","Rows, columns, cell references, text vs numbers, dates, number format, save/open CSV.","Rishabh ka video 01:41 se dekho; Saylor PRDV004 ke intro aur basic exercises karo.","10 rows ki sales sheet banao aur total/average nikaalo. Formula change karne par result update hona chahiye."],
    ["Week 2 · Formulas","SUM, AVERAGE, COUNT, MIN, MAX; absolute reference $A$1; IF, AND, OR; SUMIF / COUNTIF.","Video mein formulas 14:05 se; Saylor PRDV006 mein formulas aur functions practice karo.","Revenue = Quantity × Unit price; Profit = Revenue − Cost. Har row aur total calculate karo."],
    ["Week 3 · Clean and combine data","Sort, filters, blanks, duplicates, TRIM, date formatting, data validation, XLOOKUP / VLOOKUP, IFERROR.","Video 22:31 se filtering, 27:23 se duplicates aur 58:16 se lookup; Saylor PRDV006 complete karo.","Sales file mein missing/duplicate rows check karo, product lookup se category add karo, errors identify karo."],
    ["Week 4 · Business reports","PivotTable, grouping, slicers, charts, conditional formatting, Power Query se repeatable cleaning.","Video 1:03:32 se Pivot Table; Saylor PRDV007; phir dashboard project video follow karo.","Month aur region ke hisaab se sales/profit dashboard banao. 3 findings likho."]
  ],
  video:[
    ["Excel basics se advanced · Rishabh Mishra","Hindi · 1h 15m · shuru yahin se","https://www.youtube.com/watch?v=OX-iyb-21tk"],
    ["Excel interactive dashboard project · Rishabh Mishra","Hindi tutorial · Week 4 project","https://www.youtube.com/watch?v=gTK5rNhWJyA"]
  ],
  notion:[
    ["Spreadsheets I · Saylor PRDV004","5h estimated · basics · provider lists free certificate","https://learn.saylor.org/course/prdv004"],
    ["Spreadsheets II · Saylor PRDV006","11h estimated · formulas/formatting · free certificate listed","https://learn.saylor.org/course/prdv006"],
    ["Spreadsheets III · Saylor PRDV007","10h estimated · charts/reporting · free certificate listed","https://learn.saylor.org/course/prdv007"]
  ],
  extra:[["Microsoft Excel basic tasks","Official reference; jab doubt ho","https://support.microsoft.com/en-us/excel/basic-tasks-in-excel"]],
  check:"Bina video dekhe 10 rows enter kar sako, lookup explain kar sako, aur Pivot Table + chart se best-performing region bata sako.",
  answer:"SUMIF ek condition ke matching rows ka total karta hai. Pivot Table same data ko groups mein summarize karti hai."
},
sql:{
  why:"SQL database se sawaal poochhne ki language hai. SELECT se columns choose hote hain, WHERE se rows filter hoti hain, GROUP BY se totals group hote hain, JOIN se tables connect hoti hain.",
  weeks:[
    ["Week 5 · Database and SELECT","Database, table, row, column, key; SELECT, FROM, WHERE, DISTINCT, NULL.","Hindi SQL video 01:13 se concepts; 31:40 se basic queries. SQLBolt lessons 1–4.","Sales table se sirf North ya Marketing channel ki entries nikaalo."],
    ["Week 6 · Group and calculate","ORDER BY, LIMIT, COUNT, SUM, AVG, GROUP BY, HAVING, CASE; date grouping.","Video 49:47 se aggregation; 54:46 se GROUP BY. Kaggle Intro to SQL mein SELECT aur grouping practice.","Har region ki total revenue aur profit nikaalo, lowest se highest sort karo."],
    ["Week 7 · Join tables","Primary key, foreign key, INNER JOIN, LEFT JOIN; row duplication aur missing matches.","Video 1:12:22 se JOIN. SQLBolt lessons 6–8, Kaggle joining exercises.","Sales ko products aur customers se join karo; duplicate rows se total inflated na ho."],
    ["Week 8 · Advanced business questions","Subquery, CTE, CASE, window functions (rank/running total); common data-quality errors.","Video 1:41:25 se subqueries, 1:53:04 se windows, 2:23:18 se CTE. Kaggle Advanced SQL optional legacy.","Month-wise revenue, region ranking aur top-selling product ka query report banao."]
  ],
  video:[["SQL full course · Rishabh Mishra","Hindi · 2h 34m · examples + joins/window functions","https://www.youtube.com/watch?v=On9eSN3F8w0"],["SQL full course · Data Prodigy","Hindi · about 5h · alternative for more practice","https://www.youtube.com/watch?v=Bp703NkC00Q"]],
  notion:[["Kaggle Intro to SQL","Start after basic SQLBolt · 3h estimated · certificate listed","https://www.kaggle.com/learn/intro-to-sql"],["Kaggle Advanced SQL","Optional · 4h estimated · legacy, no longer maintained; exercises may fail","https://www.kaggle.com/learn/advanced-sql"]],
  extra:[["SQLBolt interactive lessons","Start directly in browser · no installation","https://sqlbolt.com/lesson/1"]],
  check:"10 queries khud likho: filters, grouped revenue, joins, CASE aur ranking. Explain why results change when rows duplicate.",
  answer:"WHERE row-level filtering karta hai; HAVING grouped result ko filter karta hai. LEFT JOIN left table ki unmatched rows bhi rakhta hai."
},
powerbi:{
  why:"Power BI ek reporting tool hai. Power Query data transform karta hai; data model tables ko relate karta hai; DAX measures business metrics calculate karte hain; visuals result explain karte hain.",
  weeks:[
    ["Week 9 · Data import","Power BI Desktop, CSV/Excel import, column types, data preview and report view.","Hindi video 00:32 se introduction, 04:51 se import; Microsoft Learn beginner module.","Business practice CSV import karo; dates, text aur currency types check karo."],
    ["Week 10 · Clean data and model","Power Query transformations, missing values, merge/append, relationships, fact/dimension tables.","Video 06:06 se Power Query; Microsoft Prepare and visualize path ke data modules.","Sales aur product table connect karo; date filter se report change hona chahiye."],
    ["Week 11 · DAX fundamentals","Measure vs calculated column; SUM, COUNTROWS, DIVIDE, CALCULATE, filter context; margin percentage.","Video 12:50 se calculation, Microsoft Model Data path mein DAX exercises.","Revenue, Profit aur Margin % cards banao. Margin % = total profit / total revenue."],
    ["Week 12 · Build your dashboard","Bar/line charts, filters, slicers, interactions, coherent report layout, mobile view and business storytelling.","Video 16:50 se report building; sales dashboard project ke steps practice karo.","Revenue trend, region comparison, product profitability aur top observations ka one-page dashboard."]
  ],
  video:[["Power BI beginner tutorial · Rishabh Mishra","Hindi · about 44m · first dashboard","https://www.youtube.com/watch?v=6cV3OwFrOkk"],["Power BI sales dashboard project · Rishabh Mishra","Follow along after basics","https://www.youtube.com/watch?v=fZn83JRt4Nk"]],
  notion:[["Microsoft Learn · Power BI training","Notion tracker ka official training source · self-paced learning","https://learn.microsoft.com/en-us/training/powerplatform/power-bi"],["Microsoft Learn · Prepare and visualize data","Beginner learning path · about 8h 12m","https://learn.microsoft.com/en-us/training/paths/prepare-visualize-data-power-bi/"]],
  extra:[["Microsoft Learn · Model data with Power BI","Intermediate · relationships and DAX","https://learn.microsoft.com/en-us/training/paths/model-data-power-bi/"]],
  check:"Dataset import aur clean karo, measures create karo, filter select karne par cards update hon, and 3 actionable findings explain karo.",
  answer:"Measure filter context mein calculate hota hai; calculated column har row ke liye stored value hota hai. Microsoft Learn achievement ≠ paid PL-300 professional certification."
},
business:{
  why:"MBA ka advantage business questions aur KPIs samajhna hai. Statistics se data ki reliability aur limitations samjho; analysis ka result decision tak pahunchao.",
  weeks:[
    ["Data types and quality","Numeric, categorical, date; population vs sample, missing data and outliers.","IBM SkillsBuild Data Fundamentals se shuru karo; data types ka example apni sales file mein dekho.","Identify karo kaunsa column numeric, category ya date hai. Missing values ka treatment document karo."],
    ["Descriptive statistics","Mean, median, mode, spread, standard deviation, percent change.","Urdu/Hindi statistics video se descriptive statistics chapters dekho; Khan Academy exercises.","Average order amount aur median compare karo. Ek extreme sale add karke difference explain karo."],
    ["Business metrics","Revenue, gross profit, gross margin, growth, conversion rate, CAC/CPA, retention.","MBA concepts revise karo; actual metric numerator, denominator aur period define karo.","10 leads aur 2 sales ka conversion 20% hai. 2000 revenue, 1400 cost ka margin 30% hai."],
    ["Evidence and storytelling","Correlation vs causation, sampling bias, A/B test basics, privacy, confidence in results.","IBM course se analysis process; statistics video mein sampling/correlation par focus.","Do regions compare karo; sample size aur missing data check karke recommendation aur limitations likho."]
  ],
  video:[["Statistics for data analytics · beginner crash course","Urdu/Hindi · long course; sirf descriptive stats, sampling, correlation se shuru","https://www.youtube.com/watch?v=9jkFZPI5puo"],["Statistics in depth · Krish Naik","Extra reference · 6 hours; selected sections only","https://www.youtube.com/watch?v=LZzq1zSL1bs"]],
  notion:[["IBM SkillsBuild · Data Fundamentals","Catalog mein Data Fundamentals khojo; Hindi available; 7h estimated, digital credential listed","https://skillsbuild.org/learning-catalog"]],
  extra:[["Khan Academy · Statistics and Probability","Mean/median/mode, probability and practice","https://www.khanacademy.org/math/statistics-probability"]],
  check:"Kisi manager ko mean aur median ka difference, profit margin aur correlation/causation example simple words mein samjha sako.",
  answer:"Mean outlier se bahut change ho sakta hai; median relatively stable rehta hai. Profit margin = profit / revenue × 100."
},
portfolio:{
  why:"Portfolio ek practical proof hai ki aap business problem dekhkar data clean, analyze aur explain kar sakte ho. Video copy karne ke bajay apne questions aur insights likho.",
  weeks:[
    ["Choose your problem","Business question, success metric, data source, date range and expected audience.","Kaggle par retail, marketing, finance, HR dataset choose karo. Usage terms check karo.","Problem: kaun se regions/products revenue badha rahe hain, kaun se margins kam kar rahe hain?"],
    ["Analyze and verify","Excel quality checks, SQL aggregations/join, total reconcile, missing data log.","Business sales dataset aur SQL practice script neeche download karo.","Totals Excel, SQL aur Power BI mein match hone chahiye; duplicate count aur zero values review karo."],
    ["Build and explain","Chart selection, KPI cards, clean dashboard, insights, actions and limitations.","Rishabh ke end-to-end dashboard video se structure samjho, lekin apna project banao.","One-page dashboard + one-page summary: 3 insights, 2 recommendations, uncertainty."],
    ["Share your work","README, screenshot, queries, sample data (non-sensitive), resume bullets, interview pitch.","GitHub beginner guide dekho; portfolio repo banao.","90-second explanation rehearse karo: question, data, method, insight, action."]
  ],
  video:[["End-to-end Power BI project · Rishabh Mishra","SQL database se financial dashboard · about 2h","https://www.youtube.com/watch?v=8XoDVwWdaqI"]],
  notion:[["Kaggle Datasets","Notion roadmap ka practice-data source","https://www.kaggle.com/datasets"]],
  extra:[["GitHub beginner guide","Apne projects public portfolio mein share karein","https://docs.github.com/en/get-started"]],
  check:"Apni file, queries aur dashboard ke saath interview mein result samjhao; har KPI ki definition aur assumption explain karo.",
  answer:"Insight sirf fact nahi: uska business impact aur proposed action explain karo. Recommendation ko evidence aur limitations ke saath justify karo."
},
python:{
  why:"Python optional hai. Excel/SQL ka strong foundation banne ke baad repetitive tasks automate aur large tables analyze karne mein help karta hai.",
  weeks:[
    ["Programming fundamentals","Variables, numeric/string data, lists, dictionaries, if/else, loops and functions.","CodeWithHarry Day 1 aur variables/loops chapters; Kaggle Python exercises.","5 sales numbers ki list ka total aur average nikaalo."],
    ["Pandas basics","Series, DataFrame, read_csv(), head(), info(), describe(), filtering and sorting.","CodeWithHarry Pandas video 06:56 se basics, 11:44 se CSV.","Practice sales CSV load karo aur first 5 rows, dtypes, missing values check karo."],
    ["Data cleaning","drop_duplicates, fillna, astype, groupby, merge; document assumptions.","Pandas video 18:35 se missing data aur 32:36 se merge; Kaggle Pandas exercises.","Sales data ka region wise total profit aur revenue calculate karo."],
    ["Visualisation and export","Matplotlib/pandas plotting, CSV export, reusable functions, notebook documentation.","Kaggle Pandas + own exercise. Legacy freeCodeCamp ko reference only rakho.","Aisa notebook banao jo CSV input se chart aur summary file create kare."]
  ],
  video:[["Python day 1 · CodeWithHarry","Hindi · completely new learners","https://www.youtube.com/watch?v=7wnove7K-ZQ"],["Python full course · CodeWithHarry","Hindi · focus variables, lists, conditions, loops, functions only first","https://www.youtube.com/watch?v=UrsmFxEIp5k"],["Pandas full course · CodeWithHarry","Hindi · about 35m · data analysis basics","https://www.youtube.com/watch?v=E9WGC0SLPVs"]],
  notion:[["freeCodeCamp · Data Analysis with Python","Saved in Notion but archived; old lessons may be inaccessible; certificate not verified","https://www.freecodecamp.org/learn/data-analysis-with-python/"]],
  extra:[["Kaggle Learn Python","Hands-on foundations","https://www.kaggle.com/learn/python"],["Kaggle Learn Pandas","Practice data cleaning and aggregation","https://www.kaggle.com/learn/pandas"],["freeCodeCamp · current Python curriculum","Alternative for programming fundamentals; not a direct replacement for analytics course","https://www.freecodecamp.org/learn/python-v9"]],
  check:"DataFrame load, filter, group by region, chart aur CSV export bina video copy kiye kar sako.",
  answer:"A DataFrame table jaisa structure hai. groupby category ke hisaab se rows group karke aggregate calculate karta hai."
}};
