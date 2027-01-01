# إثبات تشغيل كل الأسئلة الكتابية — البرمجة FAC112

كل كود هنا مستخرج من الملف النهائي اللي في الزيب، واتشغّل بـ `python3` في مجلد فاضي. الأسئلة اللي بتقرأ إدخال اتشغّلت بنفس المدخلات المكتوبة في ناتجها.

## المحاضرة 01 — حل المشكلات والخوارزميات

### prog:01:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح خطوات حل المشكلة الستة، وبعدين طبّقها على مشكلة: «موقع الجامعة بطيء والطلبة بيشتكوا».

```python
steps = [
    ("تحديد المشكلة", "صفحة النتايج بتاخد 12 ثانية والطلبة بيشتكوا"),
    ("تحليل السبب", "استعلامات مكررة على قاعدة البيانات وصور كبيرة"),
    ("توليد حلول", "فهرس على قاعدة البيانات + كاش + ضغط الصور"),
    ("اختيار الحل", "الفهرس والكاش أرخص وأسرع تنفيذ"),
    ("التنفيذ", "إضافة الفهرس وتشغيل الكاش ومتابعة أسبوع"),
    ("التقييم", "قياس زمن التحميل تاني ومقارنته بـ 12 ثانية"),
]
for name, action in steps:
    print(name, ":", action)
before = 12.0
after = 3.5
print("التحسين بالثواني:", round(before - after, 1))
print("نسبة التحسين:", round((before - after) / before * 100, 1))
```

**الناتج الفعلي:**

```
تحديد المشكلة : صفحة النتايج بتاخد 12 ثانية والطلبة بيشتكوا
تحليل السبب : استعلامات مكررة على قاعدة البيانات وصور كبيرة
توليد حلول : فهرس على قاعدة البيانات + كاش + ضغط الصور
اختيار الحل : الفهرس والكاش أرخص وأسرع تنفيذ
التنفيذ : إضافة الفهرس وتشغيل الكاش ومتابعة أسبوع
التقييم : قياس زمن التحميل تاني ومقارنته بـ 12 ثانية
التحسين بالثواني: 8.5
نسبة التحسين: 70.8
```

### prog:01:written:2 — ✅ يشتغل · بيقرأ إدخال (اتجرب بمدخلات)

**السؤال:** اكتب خوارزمية «اقرأ عدد دقايق واطبع الساعات والدقايق المتبقية» (مثال: 135 → 2 ساعة و15 دقيقة).

```python
minutes = int(input("Minutes: "))
hours = minutes // 60
rest = minutes % 60
print(hours, "hours and", rest, "minutes")
```

**الناتج الفعلي:**

```
Minutes: 2 hours and 15 minutes
```

### prog:01:written:3 — ✅ يشتغل · الناتج مطابق

**السؤال:** اعمل جدول تتبع لمجموع الأعداد من ١ لـ ٥، وبعدين قول الناتج النهائي.

```python
total = 0
print("i", "total")
for i in range(1, 6):
    total = total + i
    print(i, total)
print("Final:", total)
```

**الناتج الفعلي:**

```
i total
1 1
2 3
3 6
4 10
5 15
Final: 15
```

### prog:01:written:4 — ✅ يشتغل · الناتج مطابق

**السؤال:** مشكلتك: التيم بيسلّم المشروع متأخر كل مرة. اختار تقنية أو أكتر واشرح ليه، وإزاي هتستخدمها.

```python
whys = [
    "ليه المشروع متأخر؟ الشغل بيبدأ متأخر",
    "ليه بيبدأ متأخر؟ المهام مش مقسومة من الأول",
    "ليه مش مقسومة؟ مفيش خطة أسبوعية",
    "ليه مفيش خطة؟ مفيش مراجعة أسبوعية",
    "ليه مفيش مراجعة؟ مفيش مسؤول متابعة",
]
for i, line in enumerate(whys, 1):
    print("Why", i, ":", line)
weeks = 6
late_days = 9
print("متوسط التأخير في الأسبوع:", round(late_days / weeks, 1), "يوم")
print("الحل الجذري: مسؤول متابعة + مراجعة أسبوعية + تقسيم مهام")
```

**الناتج الفعلي:**

```
Why 1 : ليه المشروع متأخر؟ الشغل بيبدأ متأخر
Why 2 : ليه بيبدأ متأخر؟ المهام مش مقسومة من الأول
Why 3 : ليه مش مقسومة؟ مفيش خطة أسبوعية
Why 4 : ليه مفيش خطة؟ مفيش مراجعة أسبوعية
Why 5 : ليه مفيش مراجعة؟ مفيش مسؤول متابعة
متوسط التأخير في الأسبوع: 1.5 يوم
الحل الجذري: مسؤول متابعة + مراجعة أسبوعية + تقسيم مهام
```

### prog:01:written:5 — ✅ يشتغل · الناتج مطابق

**السؤال:** قارن بين الخوارزمية والمخطط الانسيابي والبرنامج من حيث الشكل والغرض.

```python
rows = [
    ("الشكل", "خطوات مكتوبة", "رموز ورسومات", "كود بلغة برمجة"),
    ("الغرض", "وصف الحل", "توضيح المسار", "تنفيذ الحل"),
    ("اللغة", "لغة عادية أو شبه كود", "رموز قياسية", "بايثون مثلا"),
    ("التنفيذ", "مش بينفذ", "مش بينفذ", "بينفذ على الكمبيوتر"),
]
print("البند | الخوارزمية | المخطط الانسيابي | البرنامج")
for row in rows:
    print(" | ".join(row))
```

**الناتج الفعلي:**

```
البند | الخوارزمية | المخطط الانسيابي | البرنامج
الشكل | خطوات مكتوبة | رموز ورسومات | كود بلغة برمجة
الغرض | وصف الحل | توضيح المسار | تنفيذ الحل
اللغة | لغة عادية أو شبه كود | رموز قياسية | بايثون مثلا
التنفيذ | مش بينفذ | مش بينفذ | بينفذ على الكمبيوتر
```

## المحاضرة 02 — مقدمة إلى بايثون والبرمجة

### prog:02:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح الفرق بين Compiler و Interpreter، وقول ليه بايثون بتستخدم التفسير، وإيه تأثير ده على طريقة اكتشاف الأخطاء.

```python
source = "print(2 + 3)"
code = compile(source, "<string>", "exec")
exec(code)
print(type(code).__name__)
try:
    compile("print(2 + )", "<string>", "exec")
except SyntaxError:
    print("SyntaxError")
print("بايثون بتنفذ سطر سطر بعد ما تتأكد من الصياغة")
```

**الناتج الفعلي:**

```
5
code
SyntaxError
بايثون بتنفذ سطر سطر بعد ما تتأكد من الصياغة
```

### prog:02:written:2 — ✅ يشتغل · بيقرأ إدخال (اتجرب بمدخلات)

**السؤال:** اكتب برنامج يقرأ اسم ومدينة وسن في سطر واحد، ويطبعهم في تلات سطور، وبعدها يطبع السن بعد سنتين.

```python
line = input()
parts = line.split()
name = parts[0]
city = parts[1]
age = int(parts[2])
print(name)
print(city)
print(age)
print("After 2 years:", age + 2)
```

**الناتج الفعلي:**

```
Ahmed
Cairo
20
After 2 years: 22
```

### prog:02:written:3 — ✅ يشتغل · الناتج مطابق

**السؤال:** صحّح أسماء المتغيرات دي واذكر سبب الرفض لكل واحد: 2marks، studentAge، total-marks، class، _price.

```python
marks2 = 90
studentAge = 20
total_marks = 300
student_class = "A"
_price = 15.5
print(marks2)
print(studentAge)
print(total_marks)
print(student_class)
print(_price)
```

**الناتج الفعلي:**

```
90
20
300
A
15.5
```

### prog:02:written:4 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح التحويل الضمني والصريح مع مثال لكل واحد، واشرح إيه اللي يحصل في int('abc') و '5' + 1.

```python
implicit = 5 + 2.0
print(implicit)
explicit = int("5") + 1
print(explicit)
try:
    int("abc")
except ValueError:
    print("ValueError")
try:
    "5" + 1
except TypeError:
    print("TypeError")
```

**الناتج الفعلي:**

```
7.0
6
ValueError
TypeError
```

### prog:02:written:5 — ✅ يشتغل · الناتج مطابق

**السؤال:** اكتب برنامج صغير يحسب إجمالي فاتورة (سعر × كمية) ويطبعه بصيغة واضحة، مع كومنتين على الأقل وتسمية متغيرات سليمة.

```python
# سعر القطعة الواحدة
price = 120.5
qty = 3
total = price * qty
# طباعة الإجمالي بخانتين عشريتين
print(f"Total: {total:.2f}")
```

**الناتج الفعلي:**

```
Total: 361.50
```

## المحاضرة 03 — أنواع البيانات والتعبيرات والمعاملات

### prog:03:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح الفرق بين / و // و %، وإزاي تستخدم // و % لتحويل 3725 ثانية لساعات ودقايق وثواني.

```python
print(7 / 2)
print(7 // 2)
print(7 % 2)
sec = 3725
h = sec // 3600
rest = sec % 3600
m = rest // 60
s = rest % 60
print(f"{h:02d}:{m:02d}:{s:02d}")
```

**الناتج الفعلي:**

```
3.5
3
1
01:02:05
```

### prog:03:written:2 — ✅ يشتغل · الناتج مطابق

**السؤال:** قارن بين list و tuple و set و dict من حيث الترتيب والتغيير والتكرار وطريقة الوصول.

```python
numbers_list = [3, 1, 3]
numbers_tuple = (3, 1, 3)
numbers_set = {3, 1, 3}
student = {"name": "Sara", "marks": 90}
print(numbers_list)
print(numbers_tuple)
print(numbers_set)
print(student)
numbers_list.append(2)
print(numbers_list)
try:
    numbers_tuple[0] = 9
except TypeError:
    print("TypeError: tuple ما بيتغيرش")
print(len(numbers_set))
print(student["name"])
```

**الناتج الفعلي:**

```
[3, 1, 3]
(3, 1, 3)
{1, 3}
{'name': 'Sara', 'marks': 90}
[3, 1, 3, 2]
TypeError: tuple ما بيتغيرش
2
Sara
```

### prog:03:written:3 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح أولوية المعاملات بمثال، واذكر الفرق بين syntax و runtime و logical error مع مثال لكل واحد.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(2 ** 3 + 1)
print(10 / 2 + 3)
try:
    print(10 / 0)
except ZeroDivisionError:
    print("ZeroDivisionError")
try:
    compile("if True print(1)", "<string>", "exec")
except SyntaxError:
    print("SyntaxError")
```

**الناتج الفعلي:**

```
14
20
9
8.0
ZeroDivisionError
SyntaxError
```

### prog:03:written:4 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح الفرق بين == و is، وبين in و not in، مع أمثلة.

```python
a = [1, 2, 3]
b = [1, 2, 3]
c = a
print(a == b)
print(a is b)
print(a is c)
print(2 in a)
print(5 not in a)
print("abc" in "abcdef")
```

**الناتج الفعلي:**

```
True
False
True
True
True
True
```

### prog:03:written:5 — ✅ يشتغل · بيقرأ إدخال (اتجرب بمدخلات)

**السؤال:** اكتب برنامج يقرأ اسم وثلاث درجات، ويطبع تقرير فيه المتوسط بخانتين عشريتين وحالة النجاح (٥٠ أو أكتر).

```python
name = input()
m1 = float(input())
m2 = float(input())
m3 = float(input())
average = (m1 + m2 + m3) / 3
print(f"{name}: average {average:.2f}")
print("Pass" if average >= 50 else "Fail")
```

**الناتج الفعلي:**

```
Sara: average 80.00
Pass
```

## المحاضرة 04 — الجمل الشرطية

### prog:04:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح if و if-else و if-elif-else و nested if، وقول إمتى تستخدم كل واحدة.

```python
mark = 78
if mark >= 50:
    print("if: ناجح")
if mark >= 90:
    print("if-else: A")
else:
    print("if-else: مش A")
if mark >= 90:
    print("elif: A")
elif mark >= 75:
    print("elif: B")
elif mark >= 50:
    print("elif: C")
else:
    print("elif: F")
if mark >= 50:
    if mark >= 75:
        print("nested: ناجح بتقدير جيد")
    else:
        print("nested: ناجح")
```

**الناتج الفعلي:**

```
if: ناجح
if-else: مش A
elif: B
nested: ناجح بتقدير جيد
```

### prog:04:written:2 — ✅ يشتغل · الناتج مطابق

**السؤال:** اذكر أربع أخطاء شائعة في الجمل الشرطية، وإزاي تصلح كل واحد.

```python
mark = 75
if mark >= 50:
    print("صياغة صح: ناجح")
if mark == 75:
    print("== للمقارنة مش =")
if mark >= 90:
    print("A")
elif mark >= 75:
    print("B")
else:
    print("أقل من B")
try:
    compile("if mark >= 50\n    print(1)", "<string>", "exec")
except SyntaxError:
    print("SyntaxError: النقطتين ناقصة")
try:
    compile("if mark >= 50:\nprint(1)", "<string>", "exec")
except IndentationError:
    print("IndentationError: الإزاحة ناقصة")
```

**الناتج الفعلي:**

```
صياغة صح: ناجح
== للمقارنة مش =
B
SyntaxError: النقطتين ناقصة
IndentationError: الإزاحة ناقصة
```

### prog:04:written:3 — ✅ يشتغل · بيقرأ إدخال (اتجرب بمدخلات)

**السؤال:** اكتب برنامج يقرأ درجة ويطبع التقدير A/B/C/D/F، مع رفض أي درجة خارج 0–100.

```python
mark = int(input("Mark: "))
if mark < 0 or mark > 100:
    print("Invalid mark")
elif mark >= 90:
    print("A")
elif mark >= 80:
    print("B")
elif mark >= 70:
    print("C")
elif mark >= 60:
    print("D")
else:
    print("F")
```

**الناتج الفعلي:**

```
Mark: C
```

### prog:04:written:4 — ✅ يشتغل · الناتج مطابق

**السؤال:** اكتب برنامج يحدد أكبر رقم من ثلاثة، وبرنامج تاني للتحقق من أهلية رخصة القيادة (السن ≥ 18 وبعدها نتيجة الاختبار).

```python
age = 20
passed = "no"
if age >= 18:
    if passed == "yes":
        print("Eligible")
    else:
        print("Pass the test first")
else:
    print("Too young")
```

**الناتج الفعلي:**

```
Pass the test first
```

### prog:04:written:5 — ✅ يشتغل · الناتج مطابق

**السؤال:** اتبع البرنامج ده بإيدك لـ n = -4 و n = 0 وقول الناتج في الحالتين: if n > 0: Positive / elif n < 0: Negative / else: Zero

```python
for n in (-4, 0):
    print("n =", n)
    if n > 0:
        print("Positive")
    elif n < 0:
        print("Negative")
    else:
        print("Zero")
```

**الناتج الفعلي:**

```
n = -4
Negative
n = 0
Zero
```

## المحاضرة 05 — الحلقات وبنى التحكم

### prog:05:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح الفرق بين for و while، وامتى تستخدم كل واحدة، واذكر خطأين شائعين في كل واحدة.

```python
for i in range(1, 4):
    print("for:", i)
counter = 1
while counter <= 3:
    print("while:", counter)
    counter = counter + 1
print("بعد الحلقة:", counter)
```

**الناتج الفعلي:**

```
for: 1
for: 2
for: 3
while: 1
while: 2
while: 3
بعد الحلقة: 4
```

### prog:05:written:2 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح range بثلاث صورها (stop / start,stop / start,stop,step) مع ناتج مثال لكل صورة، وقول ليه الـ stop مستثنى.

```python
print(list(range(5)))
print(list(range(2, 8)))
print(list(range(2, 11, 2)))
print(list(range(10, 0, -2)))
```

**الناتج الفعلي:**

```
[0, 1, 2, 3, 4]
[2, 3, 4, 5, 6, 7]
[2, 4, 6, 8, 10]
[10, 8, 6, 4, 2]
```

### prog:05:written:3 — ✅ يشتغل · بيقرأ إدخال (اتجرب بمدخلات)

**السؤال:** اكتب برنامج يقرأ عدد الطلبة ثم درجاتهم، ويطبع المجموع والمتوسط وعدد الناجحين والراسبين (النجاح من ٥٠).

```python
n = int(input("How many students? "))
total = 0
passed = 0
for i in range(n):
    grade = float(input("Grade: "))
    total += grade
    if grade >= 50:
        passed += 1
print("Total:", total)
print("Average:", round(total / n, 2))
print("Passed:", passed, "Failed:", n - passed)
```

**الناتج الفعلي:**

```
How many students? Grade: Grade: Grade: Total: 200.0
Average: 66.67
Passed: 2 Failed: 1
```

### prog:05:written:4 — ✅ يشتغل · الناتج مطابق

**السؤال:** اكتب برنامج يطبع مثلث نجوم من ٤ صفوف (الصف الأول نجمة، والتاني نجمتين…) واشرح إزاي الحلقتين بيشتغلوا مع بعض.

```python
for i in range(1, 5):
    for j in range(i):
        print("*", end=" ")
    print()
```

**الناتج الفعلي:**

```
* 
* * 
* * * 
* * * *
```

### prog:05:written:5 — ✅ يشتغل · الناتج مطابق

**السؤال:** اتبع الكود ده بإيدك واكتب جدول التتبع والناتج النهائي: total = 0 ثم for i in range(1,6) مع إضافة i للزوجي وطرح 1 للفردي.

```python
total = 0
print("i", "total")
for i in range(1, 6):
    if i % 2 == 0:
        total = total + i
    else:
        total = total - 1
    print(i, total)
print("Final:", total)
```

**الناتج الفعلي:**

```
i total
1 -1
2 1
3 0
4 4
5 3
Final: 3
```

## المحاضرة 06 — الدوال والبرمجة المعيارية

### prog:06:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح parameter و argument و return، والفرق بين print و return، مع مثال لدالة بترجع قيمتين.

```python
def calc(a, b):
    return a + b, a - b

x, y = calc(10, 4)
print(x, y)
```

**الناتج الفعلي:**

```
14 6
```

### prog:06:written:2 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح القيم الافتراضية، وإيه القاعدة في ترتيب المعاملات، وإيه اللي بيحصل لو مرّرت قيمة.

```python
def calculate_price(price, discount=10):
    return price - price * discount / 100

print(calculate_price(200))
print(calculate_price(200, 20))
```

**الناتج الفعلي:**

```
180.0
160.0
```

### prog:06:written:3 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح النطاق المحلي والعام، وإمتى تحتاج global، وإيه البديل الأفضل.

```python
count = 0

def update():
    global count
    count = count + 1

update()
print(count)

def update_better(value):
    return value + 1

count = update_better(count)
print(count)

def local_demo():
    inside = 5
    return inside

print(local_demo())
try:
    print(inside)
except NameError:
    print("NameError: inside is local")
```

**الناتج الفعلي:**

```
1
2
5
NameError: inside is local
```

### prog:06:written:4 — ✅ يشتغل · بيقرأ إدخال (اتجرب بمدخلات)

**السؤال:** خد برنامج حساب متوسط ٣ درجات (مكتوب كبلوك واحد) وحوّله لدوال معياريّة، واذكر فوايد التحويل.

```python
def get_marks():
    return [float(input("Mark: ")) for i in range(3)]

def calculate_average(marks):
    return sum(marks) / len(marks)

def determine_grade(avg):
    if avg >= 90:
        return "A"
    elif avg >= 60:
        return "B"
    return "C"

def display_result(avg, grade):
    print("Average:", avg, "Grade:", grade)

marks = get_marks()
avg = calculate_average(marks)
display_result(avg, determine_grade(avg))
```

**الناتج الفعلي:**

```
Mark: Mark: Mark: Average: 90.0 Grade: A
```

### prog:06:written:5 — ✅ يشتغل · الناتج مطابق

**السؤال:** قارن بين البرمجة المعيارية وغير المعيارية بخمس نقاط، وقول إمتى يفضل الكود البسيط غير المعياري.

```python
marks = [80, 90, 70]

def average(values):
    return sum(values) / len(values)

def grade(avg):
    if avg >= 90:
        return "A"
    if avg >= 75:
        return "B"
    return "C"

avg = average(marks)
print("بالمعيارية:", round(avg, 2), grade(avg))

total = 0
for m in marks:
    total = total + m
avg2 = total / len(marks)
if avg2 >= 90:
    g = "A"
elif avg2 >= 75:
    g = "B"
else:
    g = "C"
print("بدون معيارية:", round(avg2, 2), g)
```

**الناتج الفعلي:**

```
بالمعيارية: 80.0 B
بدون معيارية: 80.0 B
```

## المحاضرة 07 — التعامل مع الملفات والأخطاء

### prog:07:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح أنماط r و w و a، والفرق بين open/close و with open، وامتى تستخدم كل نمط.

```python
with open("data.txt", "w") as file:
    file.write("Ali,85\n")
with open("data.txt", "a") as file:
    file.write("Sara,90\n")
with open("data.txt", "r") as file:
    print(file.read().strip())
```

**الناتج الفعلي:**

```
Ali,85
Sara,90
```

### prog:07:written:2 — ✅ يشتغل · الناتج مطابق

**السؤال:** قارن بين read و readline و readlines وحلقة for، وقول إمتى تستخدم كل واحدة.

```python
with open("students.txt", "w") as file:
    file.write("Ali,85\nSara,90\nMona,95\n")

with open("students.txt", "r") as file:
    print(repr(file.read()))

with open("students.txt", "r") as file:
    print(repr(file.readline()))

with open("students.txt", "r") as file:
    lines = file.readlines()
print(len(lines))
print(repr(lines[0]))

with open("students.txt", "r") as file:
    for line in file:
        print(line.strip())
```

**الناتج الفعلي:**

```
'Ali,85\nSara,90\nMona,95\n'
'Ali,85\n'
3
'Ali,85\n'
Ali,85
Sara,90
Mona,95
```

### prog:07:written:3 — ✅ يشتغل · الناتج مطابق

**السؤال:** اكتب برنامج يضيف سجل طالب جديد لملف موجود من غير ما يمسح القديم، ويطبع كل السجلات بعده.

```python
with open("students.txt", "w") as file:
    file.write("Ali,85\n")
    file.write("Sara,90\n")

with open("students.txt", "a") as file:
    file.write("Mona,95\n")

with open("students.txt", "r") as file:
    for line in file:
        print(line.strip())
```

**الناتج الفعلي:**

```
Ali,85
Sara,90
Mona,95
```

### prog:07:written:4 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح إزاي تقرا وتكتب CSV بـ csv module، والفرق بين reader و DictReader.

```python
import csv

with open("students.csv", "w", newline="") as file:
    writer = csv.writer(file)
    writer.writerow(["Name", "Marks"])
    writer.writerow(["Ali", 85])
    writer.writerow(["Sara", 90])

with open("students.csv", "r", newline="") as file:
    for row in csv.reader(file):
        print(row)

with open("students.csv", "r", newline="") as file:
    for row in csv.DictReader(file):
        print(row["Name"], row["Marks"])
```

**الناتج الفعلي:**

```
['Name', 'Marks']
['Ali', '85']
['Sara', '90']
Ali 85
Sara 90
```

### prog:07:written:5 — ✅ يشتغل · الناتج مطابق

**السؤال:** اكتب برنامج يقرا ملف ويطبع محتواه، ويعالج حالتين: الملف مش موجود، والملف مفتوح في برنامج تاني. واشرح ترتيب except.

```python
with open("students.csv", "w", newline="") as file:
    file.write("Name,Marks\nAli,85\n")

try:
    with open("students.csv", "r", newline="") as file:
        print(file.read().strip())
except FileNotFoundError:
    print("File not found! Check the name and folder.")
except PermissionError:
    print("Permission denied! Close the file in Excel.")

try:
    with open("missing.csv", "r") as file:
        print(file.read())
except FileNotFoundError:
    print("File not found! Check the name and folder.")
except PermissionError:
    print("Permission denied! Close the file in Excel.")
```

**الناتج الفعلي:**

```
Name,Marks
Ali,85
File not found! Check the name and folder.
```

## المحاضرة 08 — القوائم والنصوص (Lists & Strings)

### prog:08:written:1 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح التقطيع في القوايم بثلاث صور، واذكر ناتج [1:4] و [:3] و [::-1] لقايمة من ١ لـ ٦.

```python
numbers = [1, 2, 3, 4, 5, 6]
print(numbers[1:4])
print(numbers[:3])
print(numbers[::-1])
print(numbers[0:6:2])
print(numbers[4:1:-1])
```

**الناتج الفعلي:**

```
[2, 3, 4]
[1, 2, 3]
[6, 5, 4, 3, 2, 1]
[1, 3, 5]
[5, 4, 3]
```

### prog:08:written:2 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح append و insert و extend و remove و pop، والفرق بين remove و pop، وإيه اللي بيحصل لو العنصر مش موجود.

```python
a = [1, 2, 3]
a.append(4)
a.insert(0, 0)
a.extend([5, 6])
print(a)
removed = a.pop(1)
print(removed, a)
a.remove(6)
print(a)
```

**الناتج الفعلي:**

```
[0, 1, 2, 3, 4, 5, 6]
1 [0, 2, 3, 4, 5, 6]
[0, 2, 3, 4, 5]
```

### prog:08:written:3 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح الفرق بين sort و sorted و reverse، وليه x = y.sort() بتخلي x = None.

```python
marks = [70, 95, 60, 85]
print(sorted(marks))
marks.sort(reverse=True)
print(marks)
```

**الناتج الفعلي:**

```
[60, 70, 85, 95]
[95, 85, 70, 60]
```

### prog:08:written:4 — ✅ يشتغل · الناتج مطابق

**السؤال:** اشرح إزاي تتعامل مع نص: الفهرسة والتقطيع، وإزاي تنظّف نص فيه مسافات وتقسمه وتعيد دمجه.

```python
raw = "  oMAR aLi  "
clean = raw.strip().title()
words = clean.split()
print(clean)
print(words)
print("-".join(words))
```

**الناتج الفعلي:**

```
Omar Ali
['Omar', 'Ali']
Omar-Ali
```

### prog:08:written:5 — ✅ يشتغل · الناتج مطابق

**السؤال:** اكتب برنامج يخزن أسماء ٣ طلاب ودرجاتهم، يبحث عن طالب بالاسم ويطبع درجته، ويطبع الدرجات مرتبة تنازليًا.

```python
names = ["Aisha", "Omar", "Sara"]
marks = [88, 72, 95]
target = "Sara"
if target in names:
    pos = names.index(target)
    print(target, marks[pos])
print(sorted(marks, reverse=True))
```

**الناتج الفعلي:**

```
Sara 95
[95, 88, 72]
```

---

**الإجمالي:** 40 سؤال كتابي · 40 اتشغّلوا وطابقوا · 6 منهم بيقرأوا إدخال.
