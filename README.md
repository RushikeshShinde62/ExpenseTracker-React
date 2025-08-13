# MySQL2 and Node.js API Documentation

## ✅ User Signup
### **Endpoint:**
```
POST http://localhost:3000/api/signup
```
### **Request Body:**

```json
{
    "username": "Harsh",
    "email": "harsh@gmail.com",
    "password": "123456"
}
```
### **Response:**
- **201 Created** if the user is successfully signed up.
- **400 Bad Request** if required fields are missing.

---

## ✅ User Login
### **Endpoint:**
```
POST http://localhost:3000/api/login
```
### **Request Body:**
```json
{
    "email": "harsh@gmail.com",
    "password": "123456"
}
```
### **Response:**
#### **Success (200 OK)**
```json
{
    "token": "your_generated_jwt_token",
    "user": {
        "uid": 3,
        "username": "Test User",
        "email": "test1@gmail.com",
        "password": "hashed_password",
        "created_at": "2025-02-17T07:09:30.000Z"
    }
}
```
#### **Failure (401 Unauthorized)**
```json
{
    "error": "Invalid credentials"
}
```

---

## ✅ Create a Project
### **Endpoint:**
```
POST http://localhost:3000/api/projects
```
### **Headers:**
```json
{
  "Authorization": "Bearer your_generated_jwt_token",
  "Content-Type": "application/json"
}
```
### **Request Body:**
```json
{
  "title": "My New Project",
  "description": "This is a test project."
}
```
### **Response:**
#### **Success (201 Created)**
```json
{
    "message": "Project created successfully",
    "pid": 8
}
```
#### **Failure (404 Not Found)**
```html
<body>
<pre>Cannot POST /api/projects</pre>
</body>
```

---

## ✅ Display Projects of a User
### **Endpoint:**
```
GET http://localhost:3000/api/projects
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token"
}

also add 

{
    "title":"ProjectName",
    "type":"Object detection"
}

```
### **Response:**
#### **Success (200 OK)**
```json
{
    "message": "Project created successfully",
    "pid": 17
}
```
#### **Failure (401 Unauthorized)**
```json
{
    "error": "No token provided"
}
```

## ✅ Delete a particular Project of a User
### **Endpoint:**
```
DELETE http://localhost:3000/api/projects/:id
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}
```
### **Response:**
#### **Success (200 OK)**
```json

   {
    "message": "Project deleted sucessfully"
}

```
#### **Failure (401 Unauthorized)**
```json
{
    "error": "No token provided"
}

```
OR

#### **Failure (404 Unauthorized)**
```json
{
    "error": "Project not found or already deleted"
}
```


### ✅ Update Rename an Users Project
### **Endpoint:**

```
PUT http://localhost:3000/api/projects/:id
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

 also inside the body pass projectname you want to update
 {
    "title":"New Project"
 }
```
### **Response:**
#### **Success (200 OK)**
```json

{
    "message": "Project name updated successfully"
}

```
#### **Failure (401 Unauthorized)**
```json
{
    "error": "No token provided"
}

```
OR

#### **Failure (404 Unauthorized)**
```json
{
    "error": "ProjectId not found or already updated"
}
```


### ✅ Upload Images in a  Project
### **Endpoint:**

```
POST http://localhost:3000/api/projects/:pid/upload
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

 also inside the body form add files then type- files then from local add a file
 {
    "files": "files from your machine"
 }
```
### **Response:**
#### **Success (200 OK)**
```json

{
    "message": "Files uploaded successfully"
}

```
#### **Failure (401 Unauthorized)**
```json
{
    "error": "No token provided"
}

```
OR

#### **Failure (404 Unauthorized)**
```json
{
    "error": "Connot find the route or project"
}
```

### ✅ display Images in a particular Project
### **Endpoint:**

```
GET http://localhost:3000/api/projects/:pid/images
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

```
### **Response:**
#### **Success (200 OK)**
```json

{
    "images": [
        {
            "image_url": "/uploads/21/1740134483635-png-clipart-wedding-invitation-frame-wedding-frame-yellow-flower-frame-border-holidays.png",
            "resolution": "image/png"
        },

    ]
}    

```
#### **Failure (401 Unauthorized)**
```json
{
    "error": "No token provided"
}

```
OR

#### **Failure (404 Unauthorized)**
```json
{
    "error": "Connot find the route or Images"
}
```



### ✅ display the img using just the img_id
### **Endpoint:**

```
GET http://localhost:3000/api/images/:img_id
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

```
### **Response:**
#### **Success (200 OK)**
```json

{
    "img_id": 49,
    "pid": 46,
    "uid": 21,
    "image_url": "uploads/21/46/1740724037670.png",
    "image_name": "freepik__three-caucasian-men-in-tailored-suits-standing-con__50398-Photoroom.png",
    "size_mb": "0.66",
    "resolution": "896x1152",
    "uploaded_at": "2025-02-28T06:27:18.000Z",
    "folder_path": null,
    "image_data": null,
    "image_mime": null
}  

```
#### **Failure (403 Forbidden)**
```json
{
    "error": "Invalid or expired token",
    "message": "Your session has expired. Please login again."
}

```
OR

#### **Failure (404 Unauthorized)**
```json
{
    "error": "Image not found"
}
```


### ✅ display the count of images
### **Endpoint:**

```
GET http://localhost:3000/api/projects/{pid}/images/count

dont forget to add pid here 
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

```
### **Response:**
#### **Success (200 OK)**
```json

{
    "count": 1
}

```
#### **Failure (403 Forbidden)**
```json
{
    "error": "Invalid or expired token",
    "message": "Your session has expired. Please login again."
}

```
OR

#### **Failure (200 Ok)**

But this is also wrong output

```json
{
    "count": 0
}
```


### ✅ display the Annotated   images
### **Endpoint:**

```
GET http://localhost:3000/api/annotated-images/46

dont forget to add pid here 
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

```
### **Response:**
#### **Success (200 OK)**
```json

[
    {
        "img_id": 49,
        "image_url": "uploads/21/46/1740724037670.png"
    }
]

```
#### **Failure (403 Forbidden)**
```json
{
    "error": "Invalid or expired token",
    "message": "Your session has expired. Please login again."
}

```


### ✅ display the Unannotated   images
### **Endpoint:**

```
GET http://localhost:3000/api/unannotated-images/46

dont forget to add pid here 
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

```
### **Response:**
#### **Success (200 OK)**
```json

[
    {
        "img_id": 49,
        "image_url": "uploads/21/46/1740724037670.png"
    }
]

```
#### **Failure (403 Forbidden)**
```json
{
    "error": "Invalid or expired token",
    "message": "Your session has expired. Please login again."
}

```

### ✅ display the ProjectName using the pid
### **Endpoint:**

```
GET http://localhost:3000/api/projectName

dont forget to add pid here 
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

```
### **Response:**
#### **Success (200 OK)**
```json

{
    "title": "1stproject"
}

```
#### **Failure (403 Forbidden)**
```json
{
    "error": "Invalid or expired token",
    "message": "Your session has expired. Please login again."
}

```

### ✅ Save the annotations data to the db
### **Endpoint:**

```
GET http://localhost:3000/api/annotations

dont forget to add img_id here along with label,x,y,width,height
```
### **Headers:**
```json
{
    "Authorization": "Bearer your_generated_jwt_token",
    "Content-Type":"Application/json"
}

```
### **Response:**
#### **Success (200 OK)**
```json

{
    "message": "Annotations saved successfully"
}

```
#### **Failure (403 Forbidden)**
```json
{
    "error": "Invalid or expired token",
    "message": "Your session has expired. Please login again."
}

```
#### **Failure (500 Internal Server Error)**
```json
{
    "message": "Internal Server Error"
}


---



#   v y a y - f r o n t e n d  
 