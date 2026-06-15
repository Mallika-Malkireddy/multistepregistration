from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

users=[]

class User(BaseModel):

    firstname:str
    lastname:str
    email:str
    phone:str
    dob:str
    username:str
    password:str
    role:str

class LoginRequest(BaseModel):

    username:str
    password:str

@app.get("/")
def home():

    return {"message":"FastAPI Running"}

# SIGNUP

@app.post("/signup")
def signup(user:User):

    users.append(user)

    return {
        "message":"Registration Successful",
        "user":user
    }

# SIGNIN

@app.post("/signin")
def signin(request:LoginRequest):

    for user in users:

        if(
            user.username==request.username
            and
            user.password==request.password
        ):

            return {
                "message":"Login Successful",
                "user":user
            }

    return {
        "message":"Invalid Credentials"
    }

# GET USERS

@app.get("/users")
def get_users():

    return users

# DELETE USER

@app.delete("/delete/{id}")
def delete_user(id:int):

    if id < len(users):

        users.pop(id)

        return {
            "message":"User Deleted"
        }

    return {
        "message":"User Not Found"
    }