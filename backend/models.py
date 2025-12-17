from sqlalchemy import Column, Integer, String
from database import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    empId = Column(String, unique=True, index=True)
    name = Column(String)
    designation = Column(String)
    band = Column(String)
