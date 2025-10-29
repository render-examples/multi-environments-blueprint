#!/usr/bin/env python3
"""
Minimal nightly job for blueprints demo
"""
import os
from datetime import datetime

def main():
    print(f"Nightly job started at {datetime.now()}")
    print(f"Environment: {os.getenv('NODE_ENV', 'not set')}")
    print(f"API Base URL: {os.getenv('API_BASE_URL', 'not set')}")
    print("Nightly tasks completed successfully")

if __name__ == "__main__":
    main()

