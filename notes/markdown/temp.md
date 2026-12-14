
**Оконные функции** в PySpark вычисляют значения по группе строк, заданной `Window.partitionBy(...).orderBy(...)`, и применяются через `.over(window)` — например, `row_number()`, `rank()`, `lag()/lead()`, `sum()/avg()`.

```python
from pyspark.sql import Window, functions as F
w = Window.partitionBy("dept").orderBy(F.desc("salary"))
df.withColumn("rn", F.row_number().over(w))
```

**Нюанс:** для ранжирования и `lag/lead` обязателен `orderBy`, а для агрегатов можно задать рамку `rowsBetween`/`rangeBetween`; производительность сильно зависит от `partitionBy` — без него все данные идут в одну партицию.

---

**Оконные функции** в PySpark выполняют вычисления над группой строк, связанных с текущей, **не схлопывая** строки, в отличие от `groupBy`. Окно задаётся через `Window` с `partitionBy` (группы), `orderBy` (порядок) и опционально `rowsBetween`/`rangeBetween` (границы кадра).

```python
from pyspark.sql import Window
from pyspark.sql import functions as F

w = Window.partitionBy("dept").orderBy(F.desc("salary"))

df.withColumn("rank", F.row_number().over(w)) \
  .withColumn("prev_salary", F.lag("salary", 1).over(w)) \
  .withColumn("dept_avg", F.avg("salary").over(Window.partitionBy("dept")))
```

**Основные группы функций:**
- **Ранжирование:** `row_number`, `rank`, `dense_rank`, `ntile`
- **Смещение:** `lag`, `lead`, `first`, `last`
- **Агрегатные:** `sum`, `avg`, `min`, `max`, `count` с `.over(w)`

**Нюанс:** при наличии `orderBy` кадр по умолчанию — от начала раздела до текущей строки (получается накопительный итог), а без `orderBy` — весь раздел. Окно без `partitionBy` отправляет все данные в один раздел, что сильно замедляет работу.

--- 

**Оконные функции** в PySpark вычисляют значение для каждой строки на основе группы связанных строк (окна), не схлопывая их, в отличие от `groupBy`. Окно задаётся через `Window.partitionBy(...).orderBy(...)` и применяется методом `.over()`:

```python
from pyspark.sql import Window, functions as F

w = Window.partitionBy("dept").orderBy(F.desc("salary"))
df.withColumn("rank", F.row_number().over(w))
```

Основные типы функций:
- **ранжирующие**: `row_number`, `rank`, `dense_rank`
- **аналитические**: `lag`, `lead`
- **агрегатные**: `sum`, `avg`, `max` поверх окна

**Нюанс:** при наличии `orderBy` рамка по умолчанию идёт от начала партиции до текущей строки, поэтому `sum` даёт нарастающий итог; границы меняются через `rowsBetween` или `rangeBetween`. Окно без `partitionBy` стягивает все данные в одну партицию и убивает производительность.