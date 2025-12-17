from pydantic import BaseModel

class EmployeeCreate(BaseModel):
    empId: str
    name: str
    designation: str
    band: str

class Employee(EmployeeCreate):
    id: int

    class Config:
        orm_mode = True
