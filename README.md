# Lab 6
# Preloved Finder: a thrift shop search using Web IR
ITT588 Final Lab Work. Group members: _add names and IDs_

**Video demo:**

## Introduction
Thrift items are one of a kind, so shoppers need to find them quickly by item, colour, brand or size. Preloved Finder is a front-end web app that ranks items by relevance.

## How the search works
1. Tokenising splits text into lowercase words.
2. Stop words such as "the" and "for" are removed.
3. Synonyms map some Malay and English words (jaket to jacket).
4. Simple stemming removes plurals.
5. An inverted index maps each word to the items containing it.
6. BM25 ranks items: rare words and frequent matches score higher, adjusted for text length.

Tools: HTML, CSS, JavaScript, Nginx, Docker, Ubuntu Server.

## Deploy on Ubuntu Server
    sudo apt update && sudo apt install -y docker.io git
    git clone <your-repo-url> thrift-finder && cd thrift-finder
    sudo docker build -t thrift-finder .
    sudo docker run -d --name thrift -p 8080:80 --restart unless-stopped thrift-finder
Open `http://<server-ip>:8080`.

## Limitations
Sample data only, no cart or payment, and very basic stemming.

## Video outline (about 5 minutes)
1. Members and the problem.
2. Search "blue denim jaket", then open "Why this result?".
3. Category filter and price sorting.
4. Explain search.js: index and BM25.
5. On Ubuntu: docker build, docker run, docker ps, open in browser.
