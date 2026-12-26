![Moneam · Data Science · Machine learning and computer vision](assets/moneam.svg)

[![Featured project · PixCrawler · Image datasets for computer vision · Python, FastAPI, Celery and Redis](assets/pixcrawler.svg)](https://github.com/alaamer12/PixCrawler)

I helped build **[PixCrawler](https://github.com/alaamer12/PixCrawler)**, a tool that turns search terms into image datasets. I wrote the [image downloader](https://github.com/alaamer12/PixCrawler/commit/96c5041ac4ef3b387c14e3b2c86118da0dad71cb) and [dataset API](https://github.com/alaamer12/PixCrawler/commit/b26c05aa39d1d6fa9f5ef34caca5ea6b61e2b89a), then added [live progress updates](https://github.com/alaamer12/PixCrawler/commit/fce4cd5e05d5127a9311f5199df012a4265dc277) so users can follow a long crawl without refreshing the page.

## AI & machine learning

![FER2013 · 64.26% test accuracy. Movie revenue · Test R² of 0.863 on log revenue.](assets/models.svg)

**Facial expression recognition** · I compared eight neural networks on FER2013. My CNN beat VGG16 by **4.16 percentage points** with **88% fewer parameters**. I built a FastAPI demo to try each model on the same photo.

**[Movie revenue prediction](https://github.com/joe101-cmyk/Regression/blob/add-xgboost-notebook/notebooks/Movie_Revenue_Preprocessing_and_XGBoost.ipynb)** · I trained XGBoost on post-release data and evaluated it on **3,679 films**. Adding the release weekday lowered mean absolute error by about **$175,000** per film, even though R² barely changed.

<details>
<summary><strong>Explore the model comparisons</strong></summary>

### FER2013 · Seven expression classes

![Test accuracy across eight models. ImprovedCNN leads at 64.26%, followed by VGG16 at 60.10% and ResNet50 at 59.54%.](assets/fer2013.png)

ImprovedCNN used **1.77 million** parameters. VGG16 used **14.78 million**. Both models used the same test split.

### Movie revenue · Feature selection

| XGBoost experiment | Test R² on log revenue | Mean absolute error in USD |
| --- | ---: | ---: |
| Default settings | 0.8582 | $26.95M |
| Tuned model | 0.8636 | $26.51M |
| Selected features | 0.8633 | $26.12M |
| Selected features + release weekday | 0.8632 | $25.95M |

I used cross-validation on the training set to select the final model. The two metrics answer different questions. R² describes the fit on the log scale, while absolute error measures the size of a miss in dollars.

[Read the XGBoost notebook](https://github.com/joe101-cmyk/Regression/blob/add-xgboost-notebook/notebooks/Movie_Revenue_Preprocessing_and_XGBoost.ipynb)

</details>

## City Pulse · NYC taxi demand

![Average yellow taxi pickups by hour in January 2024. Weekday pickups peaked at 6 pm and weekend pickups at 4 pm.](assets/city-pulse.svg)

I analyzed **2,786,363 yellow taxi trips** in January 2024. The busiest pickup hour shifted from **6 pm on weekdays** to **4 pm on weekends**. For this chart, I averaged pickups by hour across 23 weekdays and 8 weekend days.

## Database projects

- **University Performance** · I combined seven datasets in SQL Server using SSIS. The Power BI report connects assessment scores with activity on the learning platform.
- **Student Records** · I built a Python portal with five access roles, restricted SQL views and encrypted student records.
- **Library Management** · I used Oracle PL/SQL to track loans and late fees, then tested how a lock in one session can delay a transaction in another.

## Software projects

<a href="https://github.com/MohamedH2005/Smart-Cart"><img src="assets/smartcart.svg" width="49%" alt="SmartCart · Java Swing inventory, sales and reporting app"></a>&nbsp;<a href="https://github.com/MohamedH2005/AUTO-BL3A2L"><img src="assets/autoelite.svg" width="49%" alt="AutoElite · Compare vehicles, estimate payments and book test drives"></a>
