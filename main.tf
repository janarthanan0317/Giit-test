terraform {
  required_version = ">= 1.6.0"
  required_providers {
    null = {
      source  = "hashicorp/null"
      version = "3.2.3"
    }
  }
}

# Deliberately inert infrastructure fixture for Terraform and IaC scanners.
resource "null_resource" "scanner_demo" {
  triggers = {
    purpose = "defensive-security-scanner-validation-only"
  }
}
