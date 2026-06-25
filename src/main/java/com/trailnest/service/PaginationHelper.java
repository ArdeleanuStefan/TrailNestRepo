package com.trailnest.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Component;

@Component
public class PaginationHelper {

    private final int defaultSize;
    private final int maxSize;

    public PaginationHelper(
            @Value("${trailnest.pagination.default-size:10}") int defaultSize,
            @Value("${trailnest.pagination.max-size:50}") int maxSize) {
        this.defaultSize = defaultSize;
        this.maxSize = maxSize;
    }

    public Pageable createPageable(int page, int size, String sortBy, String direction) {
        int pageSize = size > 0 ? Math.min(size, maxSize) : defaultSize;
        Sort sort = Sort.by("asc".equalsIgnoreCase(direction) ? Sort.Direction.ASC : Sort.Direction.DESC,
                sortBy != null && !sortBy.isBlank() ? sortBy : "id");
        return PageRequest.of(Math.max(page, 0), pageSize, sort);
    }
}
