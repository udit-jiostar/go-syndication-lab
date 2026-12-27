package main

import (
	"errors"
	"fmt"
)

func label(title string) (string, error) {
	if title == "" {
		return "", errors.New("missing title")
	}
	return "Now showing: " + title, nil
}

func main() {
	message, err := label("")
	if err != nil {
		fmt.Println("Cannot list:", err)
		return
	}
	fmt.Println(message)
}
