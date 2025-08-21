provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "family_app_media" {
  bucket = "family-app-media"
}

resource "aws_rds_cluster" "family_db" {
  cluster_identifier = "family-db-cluster"
  engine            = "aurora-postgresql"
  master_username   = "admin"
  master_password   = "password"
  backup_retention_period = 5
}