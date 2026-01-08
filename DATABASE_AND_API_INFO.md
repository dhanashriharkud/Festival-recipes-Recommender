# Database and API Integration Information

## 🗄️ Database Used in This Project

### **In-Memory Data Storage (No External Database)**
This project uses **in-memory data structures** for data storage, not a traditional database. Here's what's being used:

#### 1. **User Authentication Storage**
```python
USERS = {
    'demo': hashlib.sha256('demo123'.encode()).hexdigest(),
    'admin': hashlib.sha256('admin123'.encode()).hexdigest(),
    'user': hashlib.sha256('user123'.encode()).hexdigest()
}
```
- **Type**: Python Dictionary
- **Purpose**: Stores user credentials with hashed passwords
- **Persistence**: Lost when application restarts
- **Security**: Passwords are SHA-256 hashed

#### 2. **Recipe Data Storage**
```python
festival_recipes = {
    "Diwali": ["Karanji", "Chakli", "Shankarpali", "Ladoo", "Chivda"],
    "Ganesh Chaturthi": ["Ukadiche Modak", "Fried Modak", "Puran Poli", "Ladoo"],
    # ... more festivals
}

recipe_details = {
    "Karanji": {
        "ingredients": [...],
        "steps": [...]
    },
    # ... more recipes
}
```
- **Type**: Python Dictionaries
- **Purpose**: Stores festival recipes and detailed recipe information
- **Persistence**: Hardcoded in application code
- **Size**: ~50+ recipes across 20+ festivals

#### 3. **Rating System Storage**
```python
RATINGS: dict[str, list[int]] = {}
```
- **Type**: Python Dictionary
- **Purpose**: Stores user ratings for recipes
- **Persistence**: Lost when application restarts
- **Structure**: `{recipe_id: [rating1, rating2, ...]}`

## 🌐 API Integration

### **TheMealDB API Integration**

#### **API Details**
- **Base URL**: `https://www.themealdb.com/api/json/v1/1`
- **API Key**: `1` (demo key - no registration required)
- **Rate Limit**: No strict limits, but includes delays to be respectful
- **Documentation**: https://www.themealdb.com/api.php

#### **Endpoints Used**
1. **Filter by Ingredient**: `/filter.php?i={ingredient}`
2. **Get Recipe Details**: `/lookup.php?i={meal_id}`

#### **Integration Features**
- ✅ **Automatic Recipe Search**: When users enter ingredients
- ✅ **Error Handling**: Graceful fallback if API is unavailable
- ✅ **Data Formatting**: Converts TheMealDB format to app format
- ✅ **Duplicate Removal**: Prevents duplicate recipes
- ✅ **Rate Limiting**: Small delays between requests

## 🔧 Potential Issues and Solutions

### **1. TheMealDB API Connection Issues**

#### **Common Problems:**
- **Network connectivity issues**
- **API server downtime**
- **Rate limiting (rare)**
- **Invalid ingredient names**

#### **Solutions:**

##### **Problem**: API not responding
```python
# Error handling in the code
try:
    response = requests.get(url, params=params, timeout=10)
    response.raise_for_status()
except requests.exceptions.RequestException as e:
    print(f"TheMealDB API Error: {e}")
    return []  # Return empty list, app continues with local recipes
```

##### **Problem**: Slow API responses
```python
# Solution: Added timeout and delays
response = requests.get(url, params=params, timeout=10)
time.sleep(0.1)  # Small delay between requests
```

##### **Problem**: No recipes found for ingredients
```python
# Solution: Try multiple ingredients and show helpful message
if not mealdb_results:
    flash('No international recipes found for these ingredients. Try different ingredients!', 'info')
```

### **2. Database-Related Issues**

#### **Problem**: Data lost on restart
**Current State**: All data (users, ratings) is lost when app restarts
**Solutions**:
1. **For Production**: Implement a real database (SQLite, PostgreSQL, MySQL)
2. **For Development**: Add JSON file persistence
3. **For Demo**: Current in-memory storage is sufficient

#### **Problem**: User management
**Current State**: Users are hardcoded
**Solutions**:
1. **Add user registration endpoint**
2. **Implement proper user database**
3. **Add password reset functionality**

## 🚀 Production Database Recommendations

### **For Small Scale (Recommended)**
```python
# SQLite Database
import sqlite3

def init_db():
    conn = sqlite3.connect('recipes.db')
    cursor = conn.cursor()
    
    # Users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            username TEXT UNIQUE,
            password_hash TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Ratings table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS ratings (
            id INTEGER PRIMARY KEY,
            recipe_id TEXT,
            rating INTEGER,
            user_id INTEGER,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )
    ''')
    
    conn.commit()
    conn.close()
```

### **For Large Scale**
- **PostgreSQL** for production
- **Redis** for session storage
- **MongoDB** for recipe data (if needed)

## 🔍 Testing API Integration

### **Test TheMealDB API Manually**
```python
import requests

# Test basic connectivity
url = "https://www.themealdb.com/api/json/v1/1/filter.php"
params = {'i': 'chicken'}
response = requests.get(url, params=params)
print(response.json())
```

### **Test in Application**
1. **Login** with demo credentials
2. **Enter ingredients** like "chicken", "rice", "tomato"
3. **Check results** - should show both local and TheMealDB recipes
4. **Check console** for any error messages

## 📊 Performance Considerations

### **Current Optimizations**
- ✅ **Request timeouts** (10 seconds)
- ✅ **Rate limiting** (0.1s delay between requests)
- ✅ **Duplicate removal**
- ✅ **Result limiting** (max 10 recipes)
- ✅ **Graceful error handling**

### **Future Optimizations**
- **Caching** API responses
- **Background job processing**
- **Database indexing**
- **CDN for images**

## 🛠️ Troubleshooting Steps

### **If TheMealDB API is not working:**

1. **Check Internet Connection**
   ```bash
   ping www.themealdb.com
   ```

2. **Test API Manually**
   ```bash
   curl "https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken"
   ```

3. **Check Application Logs**
   - Look for error messages in console
   - Check browser developer tools

4. **Verify Dependencies**
   ```bash
   pip install requests==2.31.0
   ```

5. **Restart Application**
   ```bash
   python app.py
   ```

### **If Database Issues Occur:**

1. **Check Python Version** (3.7+ required)
2. **Verify Dependencies** are installed
3. **Check File Permissions**
4. **Restart Application**

## 📝 Summary

- **Database**: In-memory Python dictionaries (no external database)
- **API**: TheMealDB (free, no registration required)
- **Error Handling**: Comprehensive with graceful fallbacks
- **Performance**: Optimized with timeouts and rate limiting
- **Scalability**: Ready for database upgrade when needed

The application is designed to work perfectly even if TheMealDB API is unavailable, ensuring a smooth user experience at all times.
