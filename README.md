![Moneam — Data Science](assets/moneam.png)

## [PixCrawler](https://github.com/alaamer12/PixCrawler) · Image dataset builder

I work on the backend of **PixCrawler**, a team project that turns search terms into image datasets for computer vision. I built the [image downloader](https://github.com/alaamer12/PixCrawler/commit/96c5041ac4ef3b387c14e3b2c86118da0dad71cb) and [dataset API](https://github.com/alaamer12/PixCrawler/commit/b26c05aa39d1d6fa9f5ef34caca5ea6b61e2b89a), then added [live progress updates](https://github.com/alaamer12/PixCrawler/commit/fce4cd5e05d5127a9311f5199df012a4265dc277) so users can follow a crawl as it runs.

[![PixCrawler workflow from search terms to downloaded images, quality checks and an organized dataset](assets/pixcrawler.svg)](https://github.com/alaamer12/PixCrawler)

## AI & machine learning

### Facial expression recognition · FER2013

I compared **eight neural networks** on seven expression classes. My custom CNN reached **64.26% test accuracy**, ahead of VGG16 at 60.10%. I also built a FastAPI demo that lets you upload a photo and switch between models.

<details>
<summary>Compare all eight models</summary>

![FER2013 test accuracy for all eight models, from ImprovedCNN at 64.26% to MLP at 32.20%](assets/fer2013.png)

</details>

### [Movie revenue prediction](https://github.com/joe101-cmyk/Regression/blob/add-xgboost-notebook/notebooks/Movie_Revenue_Preprocessing_and_XGBoost.ipynb)

I trained an **XGBoost** regressor using post-release movie data. On **3,679 held-out films**, the model scored **R² = 0.863** on log-transformed revenue. Adding the release weekday barely changed R², but it reduced the average absolute error by about **$175,000** per film.

## Data analysis & databases

| Project | What I built |
| --- | --- |
| **City Pulse** | An interactive dashboard for **2.79 million** NYC yellow taxi trips in January 2024. The busiest pickup hour was 6–7 pm, with **200,332 trips** across the month. |
| **University Performance** | An SSIS pipeline that loads seven education datasets into SQL Server. A dimensional model connects assessment results and online learning activity for Power BI. |
| **Student Records** | A Python portal with five access roles, restricted SQL Server views and encrypted records for grades and attendance. |
| **Library Management** | An Oracle PL/SQL system that tracks loans and returns, calculates late fees and logs changes. I used two database sessions to test how concurrent updates behave. |

## More projects

- [**SmartCart**](https://github.com/MohamedH2005/Smart-Cart) · A Java Swing desktop app for managing stock, taking orders and exporting sales reports.
- [**AutoElite**](https://github.com/MohamedH2005/AUTO-BL3A2L) · A dealership website for comparing cars, estimating monthly payments and booking test drives.
